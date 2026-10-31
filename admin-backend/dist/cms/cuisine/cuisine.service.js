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
let CuisineService = class CuisineService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async findAll(search) {
        return this.prisma.cuisine.findMany({
            where: search
                ? {
                    OR: [
                        { name: { contains: search, mode: 'insensitive' } },
                        { description: { contains: search, mode: 'insensitive' } },
                    ],
                }
                : undefined,
            orderBy: { displayOrder: 'asc' },
        });
    }
    async findOne(id) {
        const cuisine = await this.prisma.cuisine.findUnique({ where: { id } });
        if (!cuisine)
            throw new NotFoundException(`Cuisine with ID ${id} not found`);
        return cuisine;
    }
    async create(data) {
        const trimmedName = data.name.trim();
        const slug = data.slug || trimmedName.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)+/g, '');
        const existingName = await this.prisma.cuisine.findFirst({
            where: { name: { equals: trimmedName, mode: 'insensitive' } },
        });
        if (existingName) {
            throw new ConflictException(`Cuisine with name '${trimmedName}' already exists`);
        }
        const count = await this.prisma.cuisine.count();
        return this.prisma.cuisine.create({
            data: {
                name: trimmedName,
                slug,
                imageUrl: data.imageUrl,
                description: data.description,
                displayOrder: data.displayOrder ?? count,
                isActive: data.isActive !== undefined ? data.isActive : true,
                isPublished: true,
            },
        });
    }
    async update(id, data) {
        await this.findOne(id);
        if (data.name) {
            const trimmedName = data.name.trim();
            const existing = await this.prisma.cuisine.findFirst({
                where: { name: { equals: trimmedName, mode: 'insensitive' }, NOT: { id } },
            });
            if (existing) {
                throw new ConflictException(`Cuisine with name '${trimmedName}' already exists`);
            }
        }
        return this.prisma.cuisine.update({
            where: { id },
            data,
        });
    }
    async delete(id) {
        await this.findOne(id);
        return this.prisma.cuisine.delete({ where: { id } });
    }
    async toggleStatus(id) {
        const cuisine = await this.findOne(id);
        return this.prisma.cuisine.update({
            where: { id },
            data: { isActive: !cuisine.isActive },
        });
    }
    async reorder(items) {
        const transactions = items.map((item) => this.prisma.cuisine.update({
            where: { id: item.id },
            data: { displayOrder: item.displayOrder },
        }));
        await this.prisma.$transaction(transactions);
        return this.findAll();
    }
};
CuisineService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], CuisineService);
export { CuisineService };
//# sourceMappingURL=cuisine.service.js.map