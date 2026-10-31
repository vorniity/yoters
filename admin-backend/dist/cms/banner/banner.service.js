var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';
let BannerService = class BannerService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll() {
        return this.prisma.banner.findMany({
            orderBy: { displayOrder: 'asc' },
        });
    }
    async findOne(id) {
        const banner = await this.prisma.banner.findUnique({ where: { id } });
        if (!banner)
            throw new NotFoundException(`Banner with ID ${id} not found`);
        return banner;
    }
    async create(data) {
        const count = await this.prisma.banner.count();
        return this.prisma.banner.create({
            data: {
                title: data.title,
                subtitle: data.subtitle,
                imageUrl: data.imageUrl,
                mobileImageUrl: data.mobileImageUrl,
                buttonText: data.buttonText,
                buttonDestination: data.buttonDestination,
                bannerType: data.bannerType || 'HERO',
                displayOrder: data.displayOrder ?? count,
                startDate: data.startDate ? new Date(data.startDate) : null,
                endDate: data.endDate ? new Date(data.endDate) : null,
                status: data.status || 'ACTIVE',
                isPublished: true,
            },
        });
    }
    async update(id, data) {
        await this.findOne(id);
        const updateData = { ...data };
        if (data.startDate !== undefined) {
            updateData.startDate = data.startDate ? new Date(data.startDate) : null;
        }
        if (data.endDate !== undefined) {
            updateData.endDate = data.endDate ? new Date(data.endDate) : null;
        }
        return this.prisma.banner.update({
            where: { id },
            data: updateData,
        });
    }
    async delete(id) {
        await this.findOne(id);
        return this.prisma.banner.delete({ where: { id } });
    }
    async updateStatus(id, status) {
        await this.findOne(id);
        return this.prisma.banner.update({
            where: { id },
            data: { status },
        });
    }
    async reorder(items) {
        const transactions = items.map((item) => this.prisma.banner.update({
            where: { id: item.id },
            data: { displayOrder: item.displayOrder },
        }));
        await this.prisma.$transaction(transactions);
        return this.findAll();
    }
};
BannerService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], BannerService);
export { BannerService };
//# sourceMappingURL=banner.service.js.map