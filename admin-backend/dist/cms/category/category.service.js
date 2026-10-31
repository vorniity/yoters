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
let CategoryService = class CategoryService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll(search) {
        return this.prisma.foodCategory.findMany({
            where: search
                ? {
                    name: { contains: search, mode: 'insensitive' },
                }
                : undefined,
            orderBy: { displayOrder: 'asc' },
        });
    }
    async findOne(id) {
        const category = await this.prisma.foodCategory.findUnique({ where: { id } });
        if (!category)
            throw new NotFoundException(`Food Category with ID ${id} not found`);
        return category;
    }
    async create(data) {
        const slug = data.slug || data.name.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
        const existing = await this.prisma.foodCategory.findUnique({ where: { slug } });
        if (existing) {
            throw new ConflictException(`Category with slug '${slug}' already exists`);
        }
        const count = await this.prisma.foodCategory.count();
        return this.prisma.foodCategory.create({
            data: {
                name: data.name,
                slug,
                imageUrl: data.imageUrl,
                iconUrl: data.iconUrl,
                displayOrder: data.displayOrder ?? count,
                isActive: data.isActive !== undefined ? data.isActive : true,
                isPublished: true,
            },
        });
    }
    async update(id, data) {
        await this.findOne(id);
        if (data.slug) {
            const existing = await this.prisma.foodCategory.findFirst({
                where: { slug: data.slug, NOT: { id } },
            });
            if (existing) {
                throw new ConflictException(`Category with slug '${data.slug}' already exists`);
            }
        }
        return this.prisma.foodCategory.update({
            where: { id },
            data,
        });
    }
    async delete(id) {
        await this.findOne(id);
        return this.prisma.foodCategory.delete({ where: { id } });
    }
    async toggleStatus(id) {
        const category = await this.findOne(id);
        return this.prisma.foodCategory.update({
            where: { id },
            data: { isActive: !category.isActive },
        });
    }
    async reorder(items) {
        const transactions = items.map((item) => this.prisma.foodCategory.update({
            where: { id: item.id },
            data: { displayOrder: item.displayOrder },
        }));
        await this.prisma.$transaction(transactions);
        return this.findAll();
    }
};
CategoryService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], CategoryService);
export { CategoryService };
//# sourceMappingURL=category.service.js.map