import { PrismaService } from '../../prisma/prisma.service.js';
export declare class CuisineService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(search?: string): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        imageUrl: string | null;
        isPublished: boolean;
        displayOrder: number;
        slug: string;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        imageUrl: string | null;
        isPublished: boolean;
        displayOrder: number;
        slug: string;
    }>;
    create(data: {
        name: string;
        slug?: string;
        imageUrl?: string;
        description?: string;
        displayOrder?: number;
        isActive?: boolean;
    }): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        imageUrl: string | null;
        isPublished: boolean;
        displayOrder: number;
        slug: string;
    }>;
    update(id: string, data: any): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        imageUrl: string | null;
        isPublished: boolean;
        displayOrder: number;
        slug: string;
    }>;
    delete(id: string): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        imageUrl: string | null;
        isPublished: boolean;
        displayOrder: number;
        slug: string;
    }>;
    toggleStatus(id: string): Promise<{
        id: string;
        name: string;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        imageUrl: string | null;
        isPublished: boolean;
        displayOrder: number;
        slug: string;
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
        description: string | null;
        imageUrl: string | null;
        isPublished: boolean;
        displayOrder: number;
        slug: string;
    }[]>;
}
