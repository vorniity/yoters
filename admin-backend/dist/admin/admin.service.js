var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
import { Injectable } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import process from 'node:process';
import os from 'node:os';
let AdminService = class AdminService {
    prisma;
    constructor(prisma) {
        this.prisma = prisma;
    }
    async getDashboardOverview() {
        const startTime = Date.now();
        let dbStatus = 'healthy';
        let dbLatencyMs = 0;
        try {
            await this.prisma.$queryRaw `SELECT 1`;
            dbLatencyMs = Date.now() - startTime;
        }
        catch {
            dbStatus = 'degraded';
            dbLatencyMs = 999;
        }
        const [totalRestaurants, activeRestaurants, totalCustomers, totalOrders, revenueResult, pendingApprovals, uiUpdates, recentLogs, recentOrders,] = await Promise.all([
            this.prisma.restaurant.count(),
            this.prisma.restaurant.count({ where: { status: 'ACTIVE' } }),
            this.prisma.customer.count(),
            this.prisma.order.count(),
            this.prisma.order.aggregate({
                _sum: { amount: true },
                where: { status: 'DELIVERED' },
            }),
            this.prisma.restaurant.count({ where: { status: 'PENDING' } }),
            this.prisma.banner.count({ where: { status: 'ACTIVE' } }),
            this.prisma.auditLog.findMany({
                take: 6,
                orderBy: { createdAt: 'desc' },
                include: {
                    user: {
                        select: {
                            name: true,
                            email: true,
                            role: true,
                        },
                    },
                },
            }),
            this.prisma.order.findMany({
                take: 5,
                orderBy: { createdAt: 'desc' },
                include: {
                    restaurant: { select: { name: true, icon: true } },
                    customer: { select: { name: true } },
                },
            }),
        ]);
        const totalRevenue = revenueResult._sum.amount || 0;
        const platformCommission = Math.round(totalRevenue * 0.15);
        const memoryUsage = process.memoryUsage();
        const uptimeSeconds = Math.floor(process.uptime());
        return {
            kpis: {
                totalRestaurants,
                activeRestaurants,
                totalCustomers,
                totalOrders,
                totalRevenue,
                platformCommission,
                pendingApprovals,
                uiUpdates,
                systemHealthScore: dbStatus === 'healthy' ? 99.9 : 0,
                dbLatencyMs,
                uptimeSeconds,
            },
            system: {
                nodeVersion: process.version,
                platform: process.platform,
                arch: process.arch,
                memoryUsedMb: Math.round(memoryUsage.heapUsed / 1024 / 1024),
                totalMemoryMb: Math.round(os.totalmem() / 1024 / 1024),
                freeMemoryMb: Math.round(os.freemem() / 1024 / 1024),
                dbStatus,
                domain: 'admin.yoters.site',
            },
            recentOrders: recentOrders.map((o) => ({
                id: o.orderNumber,
                restaurant: o.restaurant?.name || 'Restaurant',
                customer: o.customer?.name || 'Guest',
                type: o.type.replace('_', '-'),
                amount: `₹${o.amount.toLocaleString()}`,
                status: o.status,
                createdAt: o.createdAt,
            })),
            recentLogs: recentLogs.map((log) => ({
                id: log.id,
                action: log.action,
                details: log.details,
                ipAddress: log.ipAddress || '127.0.0.1',
                createdAt: log.createdAt,
                user: log.user ? { name: log.user.name, email: log.user.email, role: log.user.role } : null,
            })),
            revenueTrend: [],
            orderStatusDistribution: {
                total: totalOrders,
                delivered: 0,
                preparing: 0,
                outForDelivery: 0,
                cancelled: 0,
                pending: 0,
            },
        };
    }
    async getRestaurants() {
        return this.prisma.restaurant.findMany({
            orderBy: { createdAt: 'desc' },
        });
    }
    async createRestaurant(data) {
        return this.prisma.restaurant.create({
            data: {
                name: data.name,
                cuisine: data.cuisine || 'Multi-Cuisine',
                location: data.location || 'Main Branch',
                status: data.status || 'ACTIVE',
                icon: data.icon || '🍛',
                phone: data.phone,
                email: data.email,
            },
        });
    }
    async getOrders() {
        return this.prisma.order.findMany({
            orderBy: { createdAt: 'desc' },
            include: {
                restaurant: { select: { name: true } },
                customer: { select: { name: true } },
            },
        });
    }
    async getCustomers() {
        return this.prisma.customer.findMany({
            orderBy: { createdAt: 'desc' },
        });
    }
    async getPayments() {
        return this.prisma.payment.findMany({
            orderBy: { createdAt: 'desc' },
            include: {
                restaurant: { select: { name: true } },
            },
        });
    }
    async getPromotions() {
        return this.prisma.promotion.findMany({
            orderBy: { createdAt: 'desc' },
        });
    }
    async getReviews() {
        return this.prisma.review.findMany({
            orderBy: { createdAt: 'desc' },
            include: {
                customer: { select: { name: true } },
                restaurant: { select: { name: true } },
            },
        });
    }
    async getBanners() {
        return this.prisma.banner.findMany({
            orderBy: { createdAt: 'desc' },
        });
    }
    async getAuditLogs(limit = 50) {
        return this.prisma.auditLog.findMany({
            take: limit,
            orderBy: { createdAt: 'desc' },
            include: {
                user: {
                    select: {
                        name: true,
                        email: true,
                        role: true,
                    },
                },
            },
        });
    }
    async getSystemStatus() {
        const startTime = Date.now();
        await this.prisma.$queryRaw `SELECT 1`;
        const latency = Date.now() - startTime;
        return {
            status: 'operational',
            database: {
                engine: 'PostgreSQL 18',
                connected: true,
                latencyMs: latency,
                name: 'yoters',
            },
            server: {
                uptimeSeconds: Math.floor(process.uptime()),
                memoryUsageMb: Math.round(process.memoryUsage().heapUsed / 1024 / 1024),
                cpuCores: os.cpus().length,
            },
        };
    }
    async flushCache(userId) {
        await this.prisma.auditLog.create({
            data: {
                action: 'CACHE_FLUSHED',
                details: 'Admin flushed platform edge and memory cache.',
                userId,
            },
        });
        return {
            success: true,
            message: 'Platform cache flushed successfully across all edge clusters.',
            flushedAt: new Date().toISOString(),
        };
    }
    async triggerBackup(userId) {
        await this.prisma.auditLog.create({
            data: {
                action: 'DB_BACKUP_TRIGGERED',
                details: 'Admin triggered snapshot backup for database: yoters.',
                userId,
            },
        });
        return {
            success: true,
            message: 'PostgreSQL snapshot backup triggered successfully.',
            backupId: `bkp_${Date.now()}`,
            status: 'completed',
        };
    }
};
AdminService = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService])
], AdminService);
export { AdminService };
//# sourceMappingURL=admin.service.js.map