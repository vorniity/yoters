import { PrismaService } from '../../prisma/prisma.service.js';
export declare const DEFAULT_APP_CONTENT_KEYS: {
    key: string;
    value: string;
    group: string;
    draftValue: string;
}[];
export declare class AppContentService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(group?: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        isPublished: boolean;
        key: string;
        value: string;
        group: string;
        draftValue: string | null;
        isDraft: boolean;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        isPublished: boolean;
        key: string;
        value: string;
        group: string;
        draftValue: string | null;
        isDraft: boolean;
    }>;
    saveDraft(id: string, draftValue: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        isPublished: boolean;
        key: string;
        value: string;
        group: string;
        draftValue: string | null;
        isDraft: boolean;
    }>;
    publish(id: string): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        isPublished: boolean;
        key: string;
        value: string;
        group: string;
        draftValue: string | null;
        isDraft: boolean;
    }>;
    bulkUpdateDrafts(items: Array<{
        id: string;
        draftValue: string;
        group?: string;
    }>): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        isPublished: boolean;
        key: string;
        value: string;
        group: string;
        draftValue: string | null;
        isDraft: boolean;
    }[]>;
    bulkPublish(): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        isPublished: boolean;
        key: string;
        value: string;
        group: string;
        draftValue: string | null;
        isDraft: boolean;
    }[]>;
    create(data: {
        key: string;
        value: string;
        group?: string;
    }): Promise<{
        id: string;
        createdAt: Date;
        updatedAt: Date;
        isPublished: boolean;
        key: string;
        value: string;
        group: string;
        draftValue: string | null;
        isDraft: boolean;
    }>;
}
