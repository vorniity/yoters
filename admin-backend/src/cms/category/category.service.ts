import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';

@Injectable()
export class CategoryService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(search?: string) {
    return this.prisma.foodCategory.findMany({
      where: search
        ? {
            name: { contains: search, mode: 'insensitive' },
          }
        : undefined,
      orderBy: { displayOrder: 'asc' },
    });
  }

  async findOne(id: string) {
    const category = await this.prisma.foodCategory.findUnique({ where: { id } });
    if (!category) throw new NotFoundException(`Food Category with ID ${id} not found`);
    return category;
  }

  async create(data: {
    name: string;
    slug?: string;
    imageUrl?: string;
    iconUrl?: string;
    displayOrder?: number;
    isActive?: boolean;
  }) {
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

  async update(id: string, data: any) {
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

  async delete(id: string) {
    await this.findOne(id);
    return this.prisma.foodCategory.delete({ where: { id } });
  }

  async toggleStatus(id: string) {
    const category = await this.findOne(id);
    return this.prisma.foodCategory.update({
      where: { id },
      data: { isActive: !category.isActive },
    });
  }

  async reorder(items: Array<{ id: string; displayOrder: number }>) {
    const transactions = items.map((item) =>
      this.prisma.foodCategory.update({
        where: { id: item.id },
        data: { displayOrder: item.displayOrder },
      }),
    );
    await this.prisma.$transaction(transactions);
    return this.findAll();
  }
}
