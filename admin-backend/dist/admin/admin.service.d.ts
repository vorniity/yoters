import { PrismaService } from '../prisma/prisma.service.js';
export declare class AdminService {
    private readonly prisma;
    constructor(prisma: PrismaService);
    getDashboardOverview(): Promise<{
        kpis: {
            totalRestaurants: number;
            activeRestaurants: number;
            totalCustomers: number;
            totalOrders: number;
            totalRevenue: number;
            platformCommission: number;
            pendingApprovals: number;
            uiUpdates: number;
            systemHealthScore: number;
            dbLatencyMs: number;
            uptimeSeconds: number;
        };
        system: {
            nodeVersion: string;
            platform: NodeJS.Platform;
            arch: NodeJS.Architecture;
            memoryUsedMb: number;
            totalMemoryMb: number;
            freeMemoryMb: number;
            dbStatus: string;
            domain: string;
        };
        recentOrders: {
            id: string;
            restaurant: string;
            customer: string;
            type: string;
            amount: string;
            status: import(".prisma/client").$Enums.OrderStatus;
            createdAt: Date;
        }[];
        recentLogs: {
            id: string;
            action: string;
            details: string | null;
            ipAddress: string;
            createdAt: Date;
            user: {
                name: string;
                email: string;
                role: import(".prisma/client").$Enums.Role;
            } | null;
        }[];
        revenueTrend: never[];
        orderStatusDistribution: {
            total: number;
            delivered: number;
            preparing: number;
            outForDelivery: number;
            cancelled: number;
            pending: number;
        };
    }>;
    getRestaurants(): Promise<{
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
    createRestaurant(data: any): Promise<{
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
    }>;
    getOrders(): Promise<({
        restaurant: {
            name: string;
        };
        customer: {
            name: string;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        updatedAt: Date;
        status: import(".prisma/client").$Enums.OrderStatus;
        amount: number;
        orderNumber: string;
        customerId: string | null;
        restaurantId: string;
        type: import(".prisma/client").$Enums.OrderType;
    })[]>;
    getCustomers(): Promise<{
        email: string | null;
        id: string;
        name: string;
        avatar: string | null;
        createdAt: Date;
        updatedAt: Date;
        status: import(".prisma/client").$Enums.CustomerStatus;
        ordersCount: number;
        phone: string;
        totalSpent: number;
    }[]>;
    getPayments(): Promise<({
        restaurant: {
            name: string;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        status: import(".prisma/client").$Enums.PaymentStatus;
        amount: number;
        restaurantId: string | null;
        type: import(".prisma/client").$Enums.PaymentType;
        transactionId: string;
        orderId: string | null;
    })[]>;
    getPromotions(): Promise<{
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
    }[]>;
    getReviews(): Promise<({
        restaurant: {
            name: string;
        };
        customer: {
            name: string;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        status: import(".prisma/client").$Enums.ReviewStatus;
        customerId: string | null;
        restaurantId: string;
        rating: number;
        comment: string;
    })[]>;
    getBanners(): Promise<{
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
    }[]>;
    getAuditLogs(limit?: number): Promise<({
        user: {
            email: string;
            name: string;
            role: import(".prisma/client").$Enums.Role;
        } | null;
    } & {
        id: string;
        createdAt: Date;
        action: string;
        details: string | null;
        ipAddress: string | null;
        userAgent: string | null;
        userId: string | null;
    })[]>;
    getSystemStatus(): Promise<{
        status: string;
        database: {
            engine: string;
            connected: boolean;
            latencyMs: number;
            name: string;
        };
        server: {
            uptimeSeconds: number;
            memoryUsageMb: number;
            cpuCores: number;
        };
    }>;
    flushCache(userId: string): Promise<{
        success: boolean;
        message: string;
        flushedAt: string;
    }>;
    triggerBackup(userId: string): Promise<{
        success: boolean;
        message: string;
        backupId: string;
        status: string;
    }>;
}
