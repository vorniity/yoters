import { PrismaService } from '../../prisma/prisma.service.js';
export declare class OverviewService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getCmsOverview(): Promise<{
        metrics: {
            totalBanners: number;
            activeBanners: number;
            totalCategories: number;
            totalCuisines: number;
            activePromotions: number;
            homepageSections: number;
            featuredRestaurants: number;
            lastPublishedDate: string | null;
            currentVersionNumber: number;
        };
        sections: {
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
        }[];
        previewData: {
            banners: {
                id: string;
                createdAt: Date;
                updatedAt: Date;
                status: string;
                title: string;
                imageUrl: string;
                isPublished: boolean;
                subtitle: string | null;
                mobileImageUrl: string | null;
                buttonText: string | null;
                buttonDestination: string | null;
                bannerType: string;
                displayOrder: number;
                startDate: Date | null;
                endDate: Date | null;
            }[];
            categories: {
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
            }[];
        };
    }>;
}
