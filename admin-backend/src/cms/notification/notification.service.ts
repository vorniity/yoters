import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';

@Injectable()
export class NotificationService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll() {
    return this.prisma.notification.findMany({
      orderBy: { createdAt: 'desc' },
    });
  }

  async findOne(id: string) {
    const item = await this.prisma.notification.findUnique({ where: { id } });
    if (!item) throw new NotFoundException(`Notification with ID ${id} not found`);
    return item;
  }

  async create(data: {
    title: string;
    description: string;
    targetAudience?: string;
    scheduleDate?: string | Date;
    expiryDate?: string | Date;
    status?: string;
  }) {
    return this.prisma.notification.create({
      data: {
        title: data.title,
        description: data.description,
        targetAudience: data.targetAudience || 'ALL',
        scheduleDate: data.scheduleDate ? new Date(data.scheduleDate) : null,
        expiryDate: data.expiryDate ? new Date(data.expiryDate) : null,
        status: data.status || 'DRAFT',
      },
    });
  }

  async update(id: string, data: any) {
    await this.findOne(id);
    const updateData: any = { ...data };
    if (data.scheduleDate !== undefined) {
      updateData.scheduleDate = data.scheduleDate ? new Date(data.scheduleDate) : null;
    }
    if (data.expiryDate !== undefined) {
      updateData.expiryDate = data.expiryDate ? new Date(data.expiryDate) : null;
    }
    return this.prisma.notification.update({
      where: { id },
      data: updateData,
    });
  }

  async delete(id: string) {
    await this.findOne(id);
    return this.prisma.notification.delete({ where: { id } });
  }

  async publishNotification(id: string) {
    await this.findOne(id);
    return this.prisma.notification.update({
      where: { id },
      data: {
        status: 'PUBLISHED',
        sentCount: 0, // Prepared for future push notification delivery provider
      },
    });
  }
}
