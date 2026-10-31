import { NotificationService } from './notification.service.js';
export declare class NotificationController {
    private readonly service;
    constructor(service: NotificationService);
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
    create(body: any): Promise<{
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
    update(id: string, body: any): Promise<{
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
    publish(id: string): Promise<{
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
