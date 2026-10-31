var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, BadRequestException, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
let PublishService = class PublishService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getVersions() {
        return this.prisma.contentVersion.findMany({
            orderBy: { versionNumber: 'desc' },
        });
    }
    async getVersion(id) {
        const version = await this.prisma.contentVersion.findUnique({ where: { id } });
        if (!version)
            throw new NotFoundException(`Version with ID ${id} not found`);
        return version;
    }
    async getPublishPreview() {
        const [sections, banners, categories, cuisines, featured, promotions, appContent] = await Promise.all([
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
    async publishNow(publishedBy, changeSummary) {
        const preview = await this.getPublishPreview();
        if (!preview.isValid) {
            throw new BadRequestException(`Publish validation failed: ${preview.validationIssues.join('; ')}`);
        }
        return this.prisma.$transaction(async (tx) => {
            const latest = await tx.contentVersion.findFirst({
                orderBy: { versionNumber: 'desc' },
            });
            const newVersionNumber = (latest?.versionNumber || 0) + 1;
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
            await tx.homepageSection.updateMany({
                data: { isPublished: true },
            });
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
            const version = await tx.contentVersion.create({
                data: {
                    versionNumber: newVersionNumber,
                    snapshot,
                    publishedBy,
                    changeSummary: changeSummary || `Production release v${newVersionNumber}`,
                    status: 'PUBLISHED',
                },
            });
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
    async rollbackToVersion(versionId, performedBy) {
        const targetVersion = await this.getVersion(versionId);
        let snapshotData;
        try {
            snapshotData = JSON.parse(targetVersion.snapshot);
        }
        catch {
            throw new BadRequestException('Snapshot data corrupted or unparseable');
        }
        return this.prisma.$transaction(async (tx) => {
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
};
PublishService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], PublishService);
export { PublishService };
//# sourceMappingURL=publish.service.js.map