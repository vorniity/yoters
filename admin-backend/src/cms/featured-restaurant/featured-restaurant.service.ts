import { Injectable, NotFoundException, BadRequestException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';

@Injectable()
export class FeaturedRestaurantService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(collectionName?: string) {
    return this.prisma.featuredRestaurant.findMany({
      where: collectionName ? { collectionName } : undefined,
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
    });
  }

  async getEligibleRestaurants(search?: string) {
    return this.prisma.restaurant.findMany({
      where: search
        ? {
            OR: [
              { name: { contains: search, mode: 'insensitive' } },
              { cuisine: { contains: search, mode: 'insensitive' } },
              { location: { contains: search, mode: 'insensitive' } },
            ],
          }
        : undefined,
      orderBy: { name: 'asc' },
    });
  }

  async addFeatured(data: {
    restaurantId: string;
    collectionName?: string;
    isFeatured?: boolean;
    isTrending?: boolean;
    displayOrder?: number;
    isVisible?: boolean;
    scheduledFrom?: string | Date;
    scheduledUntil?: string | Date;
  }) {
    // Verify restaurant exists in real PostgreSQL database
    const restaurant = await this.prisma.restaurant.findUnique({
      where: { id: data.restaurantId },
    });
    if (!restaurant) {
      throw new NotFoundException(`Restaurant with ID ${data.restaurantId} does not exist`);
    }

    const collectionName = data.collectionName || 'Featured';
    const existing = await this.prisma.featuredRestaurant.findUnique({
      where: {
        restaurantId_collectionName: {
          restaurantId: data.restaurantId,
          collectionName,
        },
      },
    });

    if (existing) {
      throw new BadRequestException(
        `This restaurant is already part of the '${collectionName}' collection.`,
      );
    }

    const count = await this.prisma.featuredRestaurant.count({
      where: { collectionName },
    });

    return this.prisma.featuredRestaurant.create({
      data: {
        restaurantId: data.restaurantId,
        collectionName,
        isFeatured: data.isFeatured !== undefined ? data.isFeatured : true,
        isTrending: data.isTrending !== undefined ? data.isTrending : false,
        displayOrder: data.displayOrder ?? count,
        isVisible: data.isVisible !== undefined ? data.isVisible : true,
        scheduledFrom: data.scheduledFrom ? new Date(data.scheduledFrom) : null,
        scheduledUntil: data.scheduledUntil ? new Date(data.scheduledUntil) : null,
      },
      include: {
        restaurant: true,
      },
    });
  }

  async update(id: string, data: any) {
    const existing = await this.prisma.featuredRestaurant.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Featured restaurant entry not found');

    const updateData: any = { ...data };
    if (data.scheduledFrom !== undefined) {
      updateData.scheduledFrom = data.scheduledFrom ? new Date(data.scheduledFrom) : null;
    }
    if (data.scheduledUntil !== undefined) {
      updateData.scheduledUntil = data.scheduledUntil ? new Date(data.scheduledUntil) : null;
    }

    return this.prisma.featuredRestaurant.update({
      where: { id },
      data: updateData,
      include: { restaurant: true },
    });
  }

  async delete(id: string) {
    const existing = await this.prisma.featuredRestaurant.findUnique({ where: { id } });
    if (!existing) throw new NotFoundException('Featured restaurant entry not found');
    return this.prisma.featuredRestaurant.delete({ where: { id } });
  }

  async toggleVisibility(id: string) {
    const item = await this.prisma.featuredRestaurant.findUnique({ where: { id } });
    if (!item) throw new NotFoundException('Featured restaurant entry not found');
    return this.prisma.featuredRestaurant.update({
      where: { id },
      data: { isVisible: !item.isVisible },
      include: { restaurant: true },
    });
  }

  async reorder(items: Array<{ id: string; displayOrder: number }>) {
    const transactions = items.map((item) =>
      this.prisma.featuredRestaurant.update({
        where: { id: item.id },
        data: { displayOrder: item.displayOrder },
      }),
    );
    await this.prisma.$transaction(transactions);
    return this.findAll();
  }
}
