import { CuisineService } from './cuisine.service.js';
export declare class CuisineController {
    private readonly cuisineService;
    constructor(cuisineService: CuisineService);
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
    create(body: any): Promise<{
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
    update(id: string, body: any): Promise<{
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
