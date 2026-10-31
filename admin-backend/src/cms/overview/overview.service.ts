import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';

@Injectable()
export class OverviewService {
  constructor(private readonly prisma: PrismaService) {}

  async getCmsOverview() {
    const [
      totalBanners,
      activeBanners,
      totalCategories,
      totalCuisines,
      activePromotions,
      homepageSections,
      latestVersion,
      sections,
      recentBanners,
      recentCategories,
      featuredCount,
    ] = await Promise.all([
      this.prisma.banner.count(),
      this.prisma.banner.count({ where: { status: 'ACTIVE' } }),
      this.prisma.foodCategory.count(),
      this.prisma.cuisine.count(),
      this.prisma.promotion.count({ where: { status: 'ACTIVE' } }),
      this.prisma.homepageSection.count(),
      this.prisma.contentVersion.findFirst({
        orderBy: { versionNumber: 'desc' },
      }),
      this.prisma.homepageSection.findMany({
        orderBy: { displayOrder: 'asc' },
      }),
      this.prisma.banner.findMany({
        where: { status: 'ACTIVE' },
        orderBy: { displayOrder: 'asc' },
        take: 5,
      }),
      this.prisma.foodCategory.findMany({
        where: { isActive: true },
        orderBy: { displayOrder: 'asc' },
        take: 10,
      }),
      this.prisma.featuredRestaurant.count({ where: { isVisible: true } }),
    ]);

    return {
      metrics: {
        totalBanners,
        activeBanners,
        totalCategories,
        totalCuisines,
        activePromotions,
        homepageSections,
        featuredRestaurants: featuredCount,
        lastPublishedDate: latestVersion?.createdAt ? latestVersion.createdAt.toISOString() : null,
        currentVersionNumber: latestVersion?.versionNumber || 0,
      },
      sections,
      previewData: {
        banners: recentBanners,
        categories: recentCategories,
      },
    };
  }
}
