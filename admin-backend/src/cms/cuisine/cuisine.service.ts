import { Injectable, NotFoundException, ConflictException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';

@Injectable()
export class CuisineService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(search?: string) {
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

  async findOne(id: string) {
    const cuisine = await this.prisma.cuisine.findUnique({ where: { id } });
    if (!cuisine) throw new NotFoundException(`Cuisine with ID ${id} not found`);
    return cuisine;
  }

  async create(data: {
    name: string;
    slug?: string;
    imageUrl?: string;
    description?: string;
    displayOrder?: number;
    isActive?: boolean;
  }) {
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

  async update(id: string, data: any) {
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

  async delete(id: string) {
    await this.findOne(id);
    return this.prisma.cuisine.delete({ where: { id } });
  }

  async toggleStatus(id: string) {
    const cuisine = await this.findOne(id);
    return this.prisma.cuisine.update({
      where: { id },
      data: { isActive: !cuisine.isActive },
    });
  }

  async reorder(items: Array<{ id: string; displayOrder: number }>) {
    const transactions = items.map((item) =>
      this.prisma.cuisine.update({
        where: { id: item.id },
        data: { displayOrder: item.displayOrder },
      }),
    );
    await this.prisma.$transaction(transactions);
    return this.findAll();
  }
}
