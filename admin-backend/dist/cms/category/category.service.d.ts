import { PrismaService } from '../../prisma/prisma.service.js';
export declare class CategoryService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(search?: string): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        imageUrl: string | null;
        isPublished: boolean;
        displayOrder: number;
        slug: string;
        iconUrl: string | null;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        imageUrl: string | null;
        isPublished: boolean;
        displayOrder: number;
        slug: string;
        iconUrl: string | null;
    }>;
    create(data: {
        name: string;
        slug?: string;
        imageUrl?: string;
        iconUrl?: string;
        displayOrder?: number;
        isActive?: boolean;
    }): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        imageUrl: string | null;
        isPublished: boolean;
        displayOrder: number;
        slug: string;
        iconUrl: string | null;
    }>;
    update(id: string, data: any): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        imageUrl: string | null;
        isPublished: boolean;
        displayOrder: number;
        slug: string;
        iconUrl: string | null;
    }>;
    delete(id: string): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        imageUrl: string | null;
        isPublished: boolean;
        displayOrder: number;
        slug: string;
        iconUrl: string | null;
    }>;
    toggleStatus(id: string): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        imageUrl: string | null;
        isPublished: boolean;
        displayOrder: number;
        slug: string;
        iconUrl: string | null;
    }>;
    reorder(items: Array<{
        id: string;
        displayOrder: number;
    }>): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        imageUrl: string | null;
        isPublished: boolean;
        displayOrder: number;
        slug: string;
        iconUrl: string | null;
    }[]>;
}
