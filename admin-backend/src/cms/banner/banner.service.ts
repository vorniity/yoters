import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';

@Injectable()
export class BannerService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.banner.findMany({
      orderBy: { displayOrder: 'asc' },
    });
  }

  async findOne(id: string) {
    const banner = await this.prisma.banner.findUnique({ where: { id } });
    if (!banner) throw new NotFoundException(`Banner with ID ${id} not found`);
    return banner;
  }

  async create(data: {
    title: string;
    subtitle?: string;
    imageUrl: string;
    mobileImageUrl?: string;
    buttonText?: string;
    buttonDestination?: string;
    bannerType?: string;
    displayOrder?: number;
    startDate?: string | Date;
    endDate?: string | Date;
    status?: string;
  }) {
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

  async update(id: string, data: any) {
    await this.findOne(id);
    const updateData: any = { ...data };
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

  async delete(id: string) {
    await this.findOne(id);
    return this.prisma.banner.delete({ where: { id } });
  }

  async updateStatus(id: string, status: string) {
    await this.findOne(id);
    return this.prisma.banner.update({
      where: { id },
      data: { status },
    });
  }

  async reorder(items: Array<{ id: string; displayOrder: number }>) {
    const transactions = items.map((item) =>
      this.prisma.banner.update({
        where: { id: item.id },
        data: { displayOrder: item.displayOrder },
      }),
    );
    await this.prisma.$transaction(transactions);
    return this.findAll();
  }
}
