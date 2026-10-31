var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
let OverviewService = class OverviewService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getCmsOverview() {
        const [totalBanners, activeBanners, totalCategories, totalCuisines, activePromotions, homepageSections, latestVersion, sections, recentBanners, recentCategories, featuredCount,] = await Promise.all([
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
};
OverviewService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], OverviewService);
export { OverviewService };
//# sourceMappingURL=overview.service.js.map