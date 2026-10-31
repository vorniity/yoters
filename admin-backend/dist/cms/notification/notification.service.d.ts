import { PrismaService } from '../../prisma/prisma.service.js';
export declare class NotificationService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: string;
        description: string;
        title: string;
        targetAudience: string;
        scheduleDate: Date | null;
        expiryDate: Date | null;
        sentCount: number;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: string;
        description: string;
        title: string;
        targetAudience: string;
        scheduleDate: Date | null;
        expiryDate: Date | null;
        sentCount: number;
    }>;
    create(data: {
        title: string;
        description: string;
        targetAudience?: string;
        scheduleDate?: string | Date;
        expiryDate?: string | Date;
        status?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: string;
        description: string;
        title: string;
        targetAudience: string;
        scheduleDate: Date | null;
        expiryDate: Date | null;
        sentCount: number;
    }>;
    update(id: string, data: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: string;
        description: string;
        title: string;
        targetAudience: string;
        scheduleDate: Date | null;
        expiryDate: Date | null;
        sentCount: number;
    }>;
    delete(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: string;
        description: string;
        title: string;
        targetAudience: string;
        scheduleDate: Date | null;
        expiryDate: Date | null;
        sentCount: number;
    }>;
    publishNotification(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: string;
        description: string;
        title: string;
        targetAudience: string;
        scheduleDate: Date | null;
        expiryDate: Date | null;
        sentCount: number;
    }>;
}
