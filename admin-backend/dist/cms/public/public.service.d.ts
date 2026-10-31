import { PrismaService } from '../../prisma/prisma.service.js';
export declare class PublicService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getPublishedHomepage(): Promise<{
        version: number;
        publishedAt: Date | null;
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
        cuisines: {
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
        }[];
        featuredRestaurants: ({
            restaurant: {
                cuisine: string;
                id: string;
                name: string;
                status: import(".prisma/client").$Enums.RestaurantStatus;
                location: string;
                ordersCount: number;
                rating: number;
                icon: string | null;
            };
        } & {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            restaurantId: string;
            displayOrder: number;
            isVisible: boolean;
            collectionName: string;
            isFeatured: boolean;
            isTrending: boolean;
            scheduledFrom: Date | null;
            scheduledUntil: Date | null;
        })[];
        promotions: {
            id: string;
            createdAt: Date;
            updatedAt: Date;
            status: string;
            type: import(".prisma/client").$Enums.CouponType;
            description: string | null;
            title: string;
            imageUrl: string | null;
            code: string;
            discount: string;
            discountValue: number;
            minOrderValue: number | null;
            maxDiscount: number | null;
            applicableRestaurants: string | null;
            applicableCategories: string | null;
            usageCount: number;
            maxUsage: number;
            validFrom: Date;
            validUntil: Date;
            isPublished: boolean;
        }[];
        content: Record<string, string>;
        appContentList: {
            key: string;
            value: string;
            group: string;
        }[];
    }>;
}
