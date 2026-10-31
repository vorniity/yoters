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
let PublicService = class PublicService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getPublishedHomepage() {
        const now = new Date();
        const [sections, banners, categories, cuisines, featured, promotions, appContent, latestVersion,] = await Promise.all([
            this.prisma.homepageSection.findMany({
                where: { isVisible: true, isPublished: true },
                orderBy: { displayOrder: 'asc' },
            }),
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
            this.prisma.foodCategory.findMany({
                where: { isActive: true, isPublished: true },
                orderBy: { displayOrder: 'asc' },
            }),
            this.prisma.cuisine.findMany({
                where: { isActive: true, isPublished: true },
                orderBy: { displayOrder: 'asc' },
            }),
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
            this.prisma.promotion.findMany({
                where: {
                    status: 'ACTIVE',
                    isPublished: true,
                    validFrom: { lte: now },
                    validUntil: { gte: now },
                },
                orderBy: { createdAt: 'desc' },
            }),
            this.prisma.appContent.findMany({
                where: { isPublished: true },
                select: {
                    key: true,
                    value: true,
                    group: true,
                },
            }),
            this.prisma.contentVersion.findFirst({
                orderBy: { versionNumber: 'desc' },
                select: {
                    versionNumber: true,
                    createdAt: true,
                },
            }),
        ]);
        const contentMap = {};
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
};
PublicService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], PublicService);
export { PublicService };
//# sourceMappingURL=public.service.js.map