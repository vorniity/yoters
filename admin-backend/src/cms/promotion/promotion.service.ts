import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';

@Injectable()
export class PromotionService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(status?: string) {
    return this.prisma.promotion.findMany({
      where: status ? { status } : undefined,
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const item = await this.prisma.promotion.findUnique({ where: { id } });
    if (!item) throw new NotFoundException(`Promotion with ID ${id} not found`);
    return item;
  }

  async create(data: {
    title: string;
    description?: string;
    imageUrl?: string;
    code: string;
    discount: string;
    type?: 'PERCENTAGE' | 'FIXED' | 'FREE_DELIVERY';
    discountValue?: number;
    minOrderValue?: number;
    maxDiscount?: number;
    applicableRestaurants?: string;
    applicableCategories?: string;
    maxUsage?: number;
    status?: string;
    validFrom?: string | Date;
    validUntil: string | Date;
  }) {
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

  async update(id: string, data: any) {
    await this.findOne(id);
    const updateData: any = { ...data };
    if (data.code) {
      updateData.code = data.code.toUpperCase().trim();
      const existing = await this.prisma.promotion.findFirst({
        where: { code: updateData.code, NOT: { id } },
      });
      if (existing) throw new ConflictException(`Promotion code '${updateData.code}' already exists`);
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

  async delete(id: string) {
    await this.findOne(id);
    return this.prisma.promotion.delete({ where: { id } });
  }

  async updateStatus(id: string, status: string) {
    await this.findOne(id);
    return this.prisma.promotion.update({
      where: { id },
      data: { status },
    });
  }
}
