import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';

@Injectable()
export class PublishService {
  constructor(private readonly prisma: PrismaService) {}

  async getVersions() {
    return this.prisma.contentVersion.findMany({
      orderBy: { versionNumber: 'desc' },
    });
  }

  async getVersion(id: string) {
    const version = await this.prisma.contentVersion.findUnique({ where: { id } });
    if (!version) throw new NotFoundException(`Version with ID ${id} not found`);
    return version;
  }

  async getPublishPreview() {
    // Collect all current draft and active components
    const [sections, banners, categories, cuisines, featured, promotions, appContent] =
      await Promise.all([
        this.prisma.homepageSection.findMany({ orderBy: { displayOrder: 'asc' } }),
        this.prisma.banner.findMany({
          where: { status: { in: ['ACTIVE', 'SCHEDULED'] } },
          orderBy: { displayOrder: 'asc' },
        }),
        this.prisma.foodCategory.findMany({
          where: { isActive: true },
          orderBy: { displayOrder: 'asc' },
        }),
        this.prisma.cuisine.findMany({
          where: { isActive: true },
          orderBy: { displayOrder: 'asc' },
        }),
        this.prisma.featuredRestaurant.findMany({
          where: { isVisible: true },
          include: { restaurant: true },
          orderBy: { displayOrder: 'asc' },
        }),
        this.prisma.promotion.findMany({
          where: { status: 'ACTIVE' },
          orderBy: { createdAt: 'desc' },
        }),
        this.prisma.appContent.findMany({ orderBy: { key: 'asc' } }),
      ]);

    const draftContentCount = appContent.filter((c) => c.isDraft).length;
    const validationIssues = [];

    if (sections.length === 0) {
      validationIssues.push('No homepage sections are configured yet.');
    }
    const visibleSections = sections.filter((s) => s.isVisible);
    if (visibleSections.length === 0 && sections.length > 0) {
      validationIssues.push('All configured homepage sections are currently set to hidden.');
    }

    return {
      isValid: validationIssues.length === 0,
      validationIssues,
      summary: {
        totalSections: sections.length,
        visibleSections: visibleSections.length,
        activeBanners: banners.length,
        activeCategories: categories.length,
        activeCuisines: cuisines.length,
        featuredRestaurants: featured.length,
        activePromotions: promotions.length,
        draftContentCount,
      },
      previewData: {
        sections,
        banners,
        categories,
        cuisines,
        featured,
        promotions,
        appContent,
      },
    };
  }

  async publishNow(publishedBy: string, changeSummary?: string) {
    // 1. Validate content
    const preview = await this.getPublishPreview();
    if (!preview.isValid) {
      throw new BadRequestException(
        `Publish validation failed: ${preview.validationIssues.join('; ')}`,
      );
    }

    // 2. Transactionally commit draft states and record snapshot
    return this.prisma.$transaction(async (tx) => {
      // Find latest version number
      const latest = await tx.contentVersion.findFirst({
        orderBy: { versionNumber: 'desc' },
      });
      const newVersionNumber = (latest?.versionNumber || 0) + 1;

      // Publish any draft app content
      const draftItems = await tx.appContent.findMany({ where: { isDraft: true } });
      for (const item of draftItems) {
        await tx.appContent.update({
          where: { id: item.id },
          data: {
            value: item.draftValue || item.value,
            isDraft: false,
            isPublished: true,
          },
        });
      }

      // Mark sections published
      await tx.homepageSection.updateMany({
        data: { isPublished: true },
      });

      // Prepare complete snapshot of published state
      const snapshot = JSON.stringify({
        versionNumber: newVersionNumber,
        publishedAt: new Date().toISOString(),
        publishedBy,
        changeSummary: changeSummary || `Published version ${newVersionNumber}`,
        sections: preview.previewData.sections,
        banners: preview.previewData.banners,
        categories: preview.previewData.categories,
        cuisines: preview.previewData.cuisines,
        featured: preview.previewData.featured,
        promotions: preview.previewData.promotions,
        appContent: preview.previewData.appContent,
      });

      // Create new ContentVersion record
      const version = await tx.contentVersion.create({
        data: {
          versionNumber: newVersionNumber,
          snapshot,
          publishedBy,
          changeSummary: changeSummary || `Production release v${newVersionNumber}`,
          status: 'PUBLISHED',
        },
      });

      // Record audit log
      await tx.auditLog.create({
        data: {
          action: 'CMS_PUBLISH',
          details: `Published CMS version ${newVersionNumber} with ${preview.summary.visibleSections} sections and ${preview.summary.activeBanners} banners.`,
          ipAddress: '127.0.0.1',
        },
      });

      return {
        success: true,
        version,
        message: `Version ${newVersionNumber} published successfully to production.`,
      };
    });
  }

  async rollbackToVersion(versionId: string, performedBy: string) {
    const targetVersion = await this.getVersion(versionId);
    let snapshotData: any;
    try {
      snapshotData = JSON.parse(targetVersion.snapshot);
    } catch {
      throw new BadRequestException('Snapshot data corrupted or unparseable');
    }

    return this.prisma.$transaction(async (tx) => {
      // 1. Restore sections from snapshot
      if (Array.isArray(snapshotData.sections)) {
        for (const sec of snapshotData.sections) {
          await tx.homepageSection.upsert({
            where: { sectionId: sec.sectionId },
            create: {
              sectionId: sec.sectionId,
              title: sec.title,
              sectionType: sec.sectionType,
              description: sec.description,
              displayOrder: sec.displayOrder,
              isVisible: sec.isVisible,
              layoutStyle: sec.layoutStyle,
              deviceVisibility: sec.deviceVisibility,
              config: sec.config,
              isPublished: true,
            },
            update: {
              title: sec.title,
              sectionType: sec.sectionType,
              description: sec.description,
              displayOrder: sec.displayOrder,
              isVisible: sec.isVisible,
              layoutStyle: sec.layoutStyle,
              deviceVisibility: sec.deviceVisibility,
              config: sec.config,
              isPublished: true,
            },
          });
        }
      }

      // 2. Restore app content from snapshot
      if (Array.isArray(snapshotData.appContent)) {
        for (const item of snapshotData.appContent) {
          await tx.appContent.upsert({
            where: { key: item.key },
            create: {
              key: item.key,
              value: item.value,
              group: item.group || 'general',
              draftValue: item.value,
              isDraft: false,
              isPublished: true,
            },
            update: {
              value: item.value,
              draftValue: item.value,
              isDraft: false,
              isPublished: true,
            },
          });
        }
      }

      // Record audit log
      await tx.auditLog.create({
        data: {
          action: 'CMS_ROLLBACK',
          details: `Rolled back CMS configuration to version ${targetVersion.versionNumber} by ${performedBy}.`,
          ipAddress: '127.0.0.1',
        },
      });

      return {
        success: true,
        message: `Successfully rolled back to version ${targetVersion.versionNumber}.`,
        restoredVersion: targetVersion,
      };
    });
  }
}
