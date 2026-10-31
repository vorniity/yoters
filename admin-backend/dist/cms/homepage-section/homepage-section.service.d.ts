import { PrismaService } from '../../prisma/prisma.service.js';
export declare const DEFAULT_SECTION_TEMPLATES: {
    sectionId: string;
    title: string;
    sectionType: string;
    description: string;
    displayOrder: number;
    isVisible: boolean;
    layoutStyle: string;
    deviceVisibility: string;
    config: string;
}[];
export declare class HomepageSectionService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        title: string;
        isPublished: boolean;
        displayOrder: number;
        sectionId: string;
        sectionType: string;
        isVisible: boolean;
        layoutStyle: string;
        deviceVisibility: string;
        config: string | null;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        title: string;
        isPublished: boolean;
        displayOrder: number;
        sectionId: string;
        sectionType: string;
        isVisible: boolean;
        layoutStyle: string;
        deviceVisibility: string;
        config: string | null;
    }>;
    create(data: {
        sectionId: string;
        title: string;
        sectionType: string;
        description?: string;
        displayOrder?: number;
        isVisible?: boolean;
        layoutStyle?: string;
        deviceVisibility?: string;
        config?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        title: string;
        isPublished: boolean;
        displayOrder: number;
        sectionId: string;
        sectionType: string;
        isVisible: boolean;
        layoutStyle: string;
        deviceVisibility: string;
        config: string | null;
    }>;
    update(id: string, data: any): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        title: string;
        isPublished: boolean;
        displayOrder: number;
        sectionId: string;
        sectionType: string;
        isVisible: boolean;
        layoutStyle: string;
        deviceVisibility: string;
        config: string | null;
    }>;
    delete(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        title: string;
        isPublished: boolean;
        displayOrder: number;
        sectionId: string;
        sectionType: string;
        isVisible: boolean;
        layoutStyle: string;
        deviceVisibility: string;
        config: string | null;
    }>;
    toggleVisibility(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        title: string;
        isPublished: boolean;
        displayOrder: number;
        sectionId: string;
        sectionType: string;
        isVisible: boolean;
        layoutStyle: string;
        deviceVisibility: string;
        config: string | null;
    }>;
    reorder(items: Array<{
        id: string;
        displayOrder: number;
    }>): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        description: string | null;
        title: string;
        isPublished: boolean;
        displayOrder: number;
        sectionId: string;
        sectionType: string;
        isVisible: boolean;
        layoutStyle: string;
        deviceVisibility: string;
        config: string | null;
    }[]>;
    initDefaults(): Promise<{
        message: string;
        count: number;
    }>;
}
