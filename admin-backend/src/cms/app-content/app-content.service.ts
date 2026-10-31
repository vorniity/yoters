import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../../prisma/prisma.service.js';

export const DEFAULT_APP_CONTENT_KEYS = [
  {
    key: 'homepage_hero_heading',
    value: 'Order Delicious Food & Dine In at the Best Restaurants',
    group: 'hero',
    draftValue: 'Order Delicious Food & Dine In at the Best Restaurants',
  },
  {
    key: 'homepage_hero_subtitle',
    value: 'Discover hand-picked dining experiences, trending menus, and fast deliveries near you.',
    group: 'hero',
    draftValue: 'Discover hand-picked dining experiences, trending menus, and fast deliveries near you.',
  },
  {
    key: 'search_placeholder',
    value: 'Search for biryani, pizza, cafes, or top restaurants in your area...',
    group: 'search',
    draftValue: 'Search for biryani, pizza, cafes, or top restaurants in your area...',
  },
  {
    key: 'announcement_banner_text',
    value: '🎉 Welcome to Yoters! Enjoy flat 20% off on your first dine-in reservation or delivery order.',
    group: 'announcements',
    draftValue: '🎉 Welcome to Yoters! Enjoy flat 20% off on your first dine-in reservation or delivery order.',
  },
  {
    key: 'promotional_subtext',
    value: 'Verified hygienic kitchens and live order telemetry across all partner venues.',
    group: 'promotional',
    draftValue: 'Verified hygienic kitchens and live order telemetry across all partner venues.',
  },
  {
    key: 'footer_about_text',
    value: 'Yoters is the modern food discovery and restaurant management platform connecting diners to exceptional culinary experiences.',
    group: 'footer',
    draftValue: 'Yoters is the modern food discovery and restaurant management platform connecting diners to exceptional culinary experiences.',
  },
  {
    key: 'footer_copyright',
    value: '© 2026 Yoters Technologies Inc. All rights reserved.',
    group: 'footer',
    draftValue: '© 2026 Yoters Technologies Inc. All rights reserved.',
  },
  {
    key: 'about_story',
    value: 'Born out of a love for seamless dining, Yoters empowers restaurants with advanced kitchen telemetry and diners with instant bookings and doorstep delivery.',
    group: 'about',
    draftValue: 'Born out of a love for seamless dining, Yoters empowers restaurants with advanced kitchen telemetry and diners with instant bookings and doorstep delivery.',
  },
];

@Injectable()
export class AppContentService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(group?: string) {
    const items = await this.prisma.appContent.findMany({
      where: group ? { group } : undefined,
      orderBy: { key: 'asc' },
    });

    if (items.length === 0) {
      // Initialize defaults so admin has real fields to edit
      for (const def of DEFAULT_APP_CONTENT_KEYS) {
        await this.prisma.appContent.create({
          data: {
            ...def,
            isDraft: false,
            isPublished: true,
          },
        });
      }
      return this.prisma.appContent.findMany({ orderBy: { key: 'asc' } });
    }

    return items;
  }

  async findOne(id: string) {
    const item = await this.prisma.appContent.findUnique({ where: { id } });
    if (!item) throw new NotFoundException(`App content item with ID ${id} not found`);
    return item;
  }

  async saveDraft(id: string, draftValue: string) {
    await this.findOne(id);
    return this.prisma.appContent.update({
      where: { id },
      data: {
        draftValue,
        isDraft: true,
      },
    });
  }

  async publish(id: string) {
    const item = await this.findOne(id);
    return this.prisma.appContent.update({
      where: { id },
      data: {
        value: item.draftValue || item.value,
        isDraft: false,
        isPublished: true,
      },
    });
  }

  async bulkUpdateDrafts(items: Array<{ id: string; draftValue: string; group?: string }>) {
    const transactions = items.map((item) =>
      this.prisma.appContent.update({
        where: { id: item.id },
        data: {
          draftValue: item.draftValue,
          isDraft: true,
        },
      }),
    );
    await this.prisma.$transaction(transactions);
    return this.findAll();
  }

  async bulkPublish() {
    const drafts = await this.prisma.appContent.findMany({ where: { isDraft: true } });
    const transactions = drafts.map((item) =>
      this.prisma.appContent.update({
        where: { id: item.id },
        data: {
          value: item.draftValue || item.value,
          isDraft: false,
          isPublished: true,
        },
      }),
    );
    if (transactions.length > 0) {
      await this.prisma.$transaction(transactions);
    }
    return this.findAll();
  }

  async create(data: { key: string; value: string; group?: string }) {
    return this.prisma.appContent.create({
      data: {
        key: data.key,
        value: data.value,
        draftValue: data.value,
        group: data.group || 'general',
        isDraft: false,
        isPublished: true,
      },
    });
  }
}
