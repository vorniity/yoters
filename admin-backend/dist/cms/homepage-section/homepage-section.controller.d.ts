import { HomepageSectionService } from './homepage-section.service.js';
export declare class HomepageSectionController {
    private readonly sectionService;
    constructor(sectionService: HomepageSectionService);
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
    create(body: any): Promise<{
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
    update(id: string, body: any): Promise<{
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
