import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';

@Injectable()
export class PublicService {
  constructor(private readonly prisma: PrismaService) {}

  async getPublishedHomepage() {
    const now = new Date();

    const [
      sections,
      banners,
      categories,
      cuisines,
      featured,
      promotions,
      appContent,
      latestVersion,
    ] = await Promise.all([
      // Only published and visible homepage sections
      this.prisma.homepageSection.findMany({
        where: { isVisible: true, isPublished: true },
        orderBy: { displayOrder: 'asc' },
      }),

      // Only published, active banners within valid date ranges
      this.prisma.banner.findMany({
        where: {
          status: 'ACTIVE',
          isPublished: true,
          OR: [
            { startDate: null, endDate: null },
            { startDate: { lte: now }, endDate: null },
            { startDate: null, endDate: { gte: now } },
            { startDate: { lte: now }, endDate: { gte: now } },
          ],
        },
        orderBy: { displayOrder: 'asc' },
      }),

      // Active food categories
      this.prisma.foodCategory.findMany({
        where: { isActive: true, isPublished: true },
        orderBy: { displayOrder: 'asc' },
      }),

      // Active cuisines
      this.prisma.cuisine.findMany({
        where: { isActive: true, isPublished: true },
        orderBy: { displayOrder: 'asc' },
      }),

      // Visible featured restaurants with actual PostgreSQL restaurant details
      this.prisma.featuredRestaurant.findMany({
        where: {
          isVisible: true,
          OR: [
            { scheduledFrom: null, scheduledUntil: null },
            { scheduledFrom: { lte: now }, scheduledUntil: null },
            { scheduledFrom: null, scheduledUntil: { gte: now } },
            { scheduledFrom: { lte: now }, scheduledUntil: { gte: now } },
          ],
        },
        include: {
          restaurant: {
            select: {
              id: true,
              name: true,
              cuisine: true,
              location: true,
              icon: true,
              rating: true,
              status: true,
              ordersCount: true,
            },
          },
        },
        orderBy: { displayOrder: 'asc' },
      }),

      // Active promotions
      this.prisma.promotion.findMany({
        where: {
          status: 'ACTIVE',
          isPublished: true,
          validFrom: { lte: now },
          validUntil: { gte: now },
        },
        orderBy: { createdAt: 'desc' },
      }),

      // Published app content copy
      this.prisma.appContent.findMany({
        where: { isPublished: true },
        select: {
          key: true,
          value: true,
          group: true,
        },
      }),

      // Latest published version record
      this.prisma.contentVersion.findFirst({
        orderBy: { versionNumber: 'desc' },
        select: {
          versionNumber: true,
          createdAt: true,
        },
      }),
    ]);

    // Format appContent as an easy lookup map for customer clients
    const contentMap: Record<string, string> = {};
    for (const item of appContent) {
      contentMap[item.key] = item.value;
    }

    return {
      version: latestVersion?.versionNumber || 0,
      publishedAt: latestVersion?.createdAt || null,
      sections,
      banners,
      categories,
      cuisines,
      featuredRestaurants: featured,
      promotions,
      content: contentMap,
      appContentList: appContent,
    };
  }
}
