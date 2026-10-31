var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
export const DEFAULT_SECTION_TEMPLATES = [
    {
        sectionId: 'hero-banner',
        title: 'Featured Campaigns & Hero Carousel',
        sectionType: 'HERO_BANNER',
        description: 'Rotating promotional banners showcasing top offers and events.',
        displayOrder: 0,
        isVisible: true,
        layoutStyle: 'CAROUSEL',
        deviceVisibility: 'ALL',
        config: JSON.stringify({ autoPlay: true, intervalSeconds: 5 }),
    },
    {
        sectionId: 'food-categories',
        title: 'Explore By Category',
        sectionType: 'FOOD_CATEGORIES',
        description: 'Top food categories like Biryani, Pizza, Burgers, and Desserts.',
        displayOrder: 1,
        isVisible: true,
        layoutStyle: 'HORIZONTAL_SCROLL',
        deviceVisibility: 'ALL',
        config: JSON.stringify({ limit: 12 }),
    },
    {
        sectionId: 'featured-restaurants',
        title: 'Featured On Yoters',
        sectionType: 'FEATURED_RESTAURANTS',
        description: 'Curated premium dining spots with exclusive Yoters perks.',
        displayOrder: 2,
        isVisible: true,
        layoutStyle: 'GRID',
        deviceVisibility: 'ALL',
        config: JSON.stringify({ collection: 'Featured', limit: 8 }),
    },
    {
        sectionId: 'special-offers',
        title: 'Deals & Special Offers',
        sectionType: 'SPECIAL_OFFERS',
        description: 'Active discount codes and seasonal promotional vouchers.',
        displayOrder: 3,
        isVisible: true,
        layoutStyle: 'HORIZONTAL_SCROLL',
        deviceVisibility: 'ALL',
        config: JSON.stringify({ limit: 6 }),
    },
    {
        sectionId: 'popular-cuisines',
        title: 'Popular Cuisines',
        sectionType: 'POPULAR_CUISINES',
        description: 'Cuisines loved by local diners.',
        displayOrder: 4,
        isVisible: true,
        layoutStyle: 'GRID',
        deviceVisibility: 'ALL',
        config: JSON.stringify({ limit: 8 }),
    },
    {
        sectionId: 'trending-dishes',
        title: 'Trending Around You',
        sectionType: 'TRENDING_DISHES',
        description: 'Top trending restaurants and dishes this week.',
        displayOrder: 5,
        isVisible: true,
        layoutStyle: 'TWO_ROW_GRID',
        deviceVisibility: 'ALL',
        config: JSON.stringify({ limit: 8 }),
    },
    {
        sectionId: 'new-restaurants',
        title: 'Newly Added Restaurants',
        sectionType: 'NEW_RESTAURANTS',
        description: 'Fresh kitchens and newly opened spots recently onboarded.',
        displayOrder: 6,
        isVisible: true,
        layoutStyle: 'HORIZONTAL_SCROLL',
        deviceVisibility: 'ALL',
        config: JSON.stringify({ limit: 8 }),
    },
    {
        sectionId: 'recommended-restaurants',
        title: 'Recommended For You',
        sectionType: 'RECOMMENDED_RESTAURANTS',
        description: 'Personalized recommendations based on diner ratings.',
        displayOrder: 7,
        isVisible: true,
        layoutStyle: 'GRID',
        deviceVisibility: 'ALL',
        config: JSON.stringify({ limit: 8 }),
    },
    {
        sectionId: 'promotional-campaigns',
        title: 'Partner Highlights & Special Delivery',
        sectionType: 'PROMOTIONAL_CAMPAIGNS',
        description: 'Full-width banner highlight for partner brand events.',
        displayOrder: 8,
        isVisible: true,
        layoutStyle: 'BANNER',
        deviceVisibility: 'ALL',
        config: JSON.stringify({}),
    },
];
let HomepageSectionService = class HomepageSectionService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll() {
        return this.prisma.homepageSection.findMany({
            orderBy: { displayOrder: 'asc' },
        });
    }
    async findOne(id) {
        const section = await this.prisma.homepageSection.findUnique({ where: { id } });
        if (!section)
            throw new NotFoundException(`Homepage Section with ID ${id} not found`);
        return section;
    }
    async create(data) {
        const existing = await this.prisma.homepageSection.findUnique({
            where: { sectionId: data.sectionId },
        });
        if (existing) {
            throw new ConflictException(`Section ID '${data.sectionId}' is already in use`);
        }
        const count = await this.prisma.homepageSection.count();
        return this.prisma.homepageSection.create({
            data: {
                sectionId: data.sectionId,
                title: data.title,
                sectionType: data.sectionType,
                description: data.description,
                displayOrder: data.displayOrder ?? count,
                isVisible: data.isVisible !== undefined ? data.isVisible : true,
                layoutStyle: data.layoutStyle || 'GRID',
                deviceVisibility: data.deviceVisibility || 'ALL',
                config: data.config || null,
                isPublished: true,
            },
        });
    }
    async update(id, data) {
        await this.findOne(id);
        if (data.sectionId) {
            const existing = await this.prisma.homepageSection.findFirst({
                where: { sectionId: data.sectionId, NOT: { id } },
            });
            if (existing) {
                throw new ConflictException(`Section ID '${data.sectionId}' is already in use`);
            }
        }
        return this.prisma.homepageSection.update({
            where: { id },
            data,
        });
    }
    async delete(id) {
        await this.findOne(id);
        return this.prisma.homepageSection.delete({ where: { id } });
    }
    async toggleVisibility(id) {
        const section = await this.findOne(id);
        return this.prisma.homepageSection.update({
            where: { id },
            data: { isVisible: !section.isVisible },
        });
    }
    async reorder(items) {
        const transactions = items.map((item) => this.prisma.homepageSection.update({
            where: { id: item.id },
            data: { displayOrder: item.displayOrder },
        }));
        await this.prisma.$transaction(transactions);
        return this.findAll();
    }
    async initDefaults() {
        const count = await this.prisma.homepageSection.count();
        if (count > 0) {
            return { message: 'Sections already exist', count };
        }
        const created = [];
        for (const tpl of DEFAULT_SECTION_TEMPLATES) {
            const item = await this.prisma.homepageSection.create({
                data: {
                    ...tpl,
                    isPublished: true,
                },
            });
            created.push(item);
        }
        return { message: 'Initialized default section templates successfully', count: created.length };
    }
};
HomepageSectionService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], HomepageSectionService);
export { HomepageSectionService };
//# sourceMappingURL=homepage-section.service.js.map