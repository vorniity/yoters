import { CategoryService } from './category.service.js';
export declare class CategoryController {
    private readonly categoryService;
    constructor(categoryService: CategoryService);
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
    create(body: any): Promise<{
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
    update(id: string, body: any): Promise<{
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
