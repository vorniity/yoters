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
let PromotionService = class PromotionService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll(status) {
        return this.prisma.promotion.findMany({
            where: status ? { status } : undefined,
            orderBy: { createdAt: 'desc' },
        });
    }
    async findOne(id) {
        const item = await this.prisma.promotion.findUnique({ where: { id } });
        if (!item)
            throw new NotFoundException(`Promotion with ID ${id} not found`);
        return item;
    }
    async create(data) {
        const code = data.code.toUpperCase().trim();
        const existing = await this.prisma.promotion.findUnique({ where: { code } });
        if (existing) {
            throw new ConflictException(`Promotion code '${code}' already exists`);
        }
        return this.prisma.promotion.create({
            data: {
                title: data.title || code,
                description: data.description,
                imageUrl: data.imageUrl,
                code,
                discount: data.discount,
                type: data.type || 'PERCENTAGE',
                discountValue: data.discountValue ?? (parseFloat(data.discount) || 0),
                minOrderValue: data.minOrderValue ? Number(data.minOrderValue) : null,
                maxDiscount: data.maxDiscount ? Number(data.maxDiscount) : null,
                applicableRestaurants: data.applicableRestaurants || 'ALL',
                applicableCategories: data.applicableCategories || 'ALL',
                maxUsage: data.maxUsage ? Number(data.maxUsage) : 500,
                status: data.status || 'ACTIVE',
                validFrom: data.validFrom ? new Date(data.validFrom) : new Date(),
                validUntil: new Date(data.validUntil),
                isPublished: true,
            },
        });
    }
    async update(id, data) {
        await this.findOne(id);
        const updateData = { ...data };
        if (data.code) {
            updateData.code = data.code.toUpperCase().trim();
            const existing = await this.prisma.promotion.findFirst({
                where: { code: updateData.code, NOT: { id } },
            });
            if (existing)
                throw new ConflictException(`Promotion code '${updateData.code}' already exists`);
        }
        if (data.validFrom !== undefined) {
            updateData.validFrom = data.validFrom ? new Date(data.validFrom) : new Date();
        }
        if (data.validUntil !== undefined) {
            updateData.validUntil = new Date(data.validUntil);
        }
        if (data.minOrderValue !== undefined) {
            updateData.minOrderValue = data.minOrderValue ? Number(data.minOrderValue) : null;
        }
        if (data.maxDiscount !== undefined) {
            updateData.maxDiscount = data.maxDiscount ? Number(data.maxDiscount) : null;
        }
        return this.prisma.promotion.update({
            where: { id },
            data: updateData,
        });
    }
    async delete(id) {
        await this.findOne(id);
        return this.prisma.promotion.delete({ where: { id } });
    }
    async updateStatus(id, status) {
        await this.findOne(id);
        return this.prisma.promotion.update({
            where: { id },
            data: { status },
        });
    }
};
PromotionService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], PromotionService);
export { PromotionService };
//# sourceMappingURL=promotion.service.js.map