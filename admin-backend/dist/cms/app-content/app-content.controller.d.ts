import { AppContentService } from './app-content.service.js';
export declare class AppContentController {
    private readonly service;
    constructor(service: AppContentService);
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
    create(body: any): Promise<{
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
}
