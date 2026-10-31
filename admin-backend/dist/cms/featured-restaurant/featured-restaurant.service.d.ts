import { PrismaService } from '../../prisma/prisma.service.js';
export declare class FeaturedRestaurantService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    findAll(collectionName?: string): Promise<({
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
    })[]>;
    getEligibleRestaurants(search?: string): Promise<{
        cuisine: string;
        email: string | null;
        id: string;
        name: string;
        createdAt: Date;
        updatedAt: Date;
        status: import(".prisma/client").$Enums.RestaurantStatus;
        location: string;
        ordersCount: number;
        rating: number;
        icon: string | null;
        phone: string | null;
    }[]>;
    addFeatured(data: {
        restaurantId: string;
        collectionName?: string;
        isFeatured?: boolean;
        isTrending?: boolean;
        displayOrder?: number;
        isVisible?: boolean;
        scheduledFrom?: string | Date;
        scheduledUntil?: string | Date;
    }): Promise<{
        restaurant: {
            cuisine: string;
            email: string | null;
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            status: import(".prisma/client").$Enums.RestaurantStatus;
            location: string;
            ordersCount: number;
            rating: number;
            icon: string | null;
            phone: string | null;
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
    }>;
    update(id: string, data: any): Promise<{
        restaurant: {
            cuisine: string;
            email: string | null;
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            status: import(".prisma/client").$Enums.RestaurantStatus;
            location: string;
            ordersCount: number;
            rating: number;
            icon: string | null;
            phone: string | null;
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
    }>;
    delete(id: string): Promise<{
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
    }>;
    toggleVisibility(id: string): Promise<{
        restaurant: {
            cuisine: string;
            email: string | null;
            id: string;
            name: string;
            createdAt: Date;
            updatedAt: Date;
            status: import(".prisma/client").$Enums.RestaurantStatus;
            location: string;
            ordersCount: number;
            rating: number;
            icon: string | null;
            phone: string | null;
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
    }>;
    reorder(items: Array<{
        id: string;
        displayOrder: number;
    }>): Promise<({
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
    })[]>;
}
