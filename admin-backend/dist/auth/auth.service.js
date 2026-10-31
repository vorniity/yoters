var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var AuthService_1;
import { Injectable, UnauthorizedException, ForbiddenException, Logger } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service.js';
import { Role } from '@prisma/client';
import bcrypt from 'bcryptjs';
let AuthService = AuthService_1 = class AuthService {
    prisma;
    jwtService;
    configService;
    logger = new Logger(AuthService_1.name);
    constructor(prisma, jwtService, configService) {
        this.prisma = prisma;
        this.jwtService = jwtService;
        this.configService = configService;
    }
    async onModuleInit() {
        await this.seedOwnerAndInitialData();
    }
    async seedOwnerAndInitialData() {
        try {
            const ownerEmail = this.configService.get('OWNER_EMAIL') || 'owner@yoters.site';
            const defaultPassword = this.configService.get('OWNER_DEFAULT_PASSWORD') || 'Owner@123456';
            const existingOwner = await this.prisma.user.findFirst({
                where: {
                    OR: [{ email: ownerEmail }, { role: Role.OWNER }],
                },
            });
            if (!existingOwner) {
                const hashedPassword = await bcrypt.hash(defaultPassword, 10);
                const newOwner = await this.prisma.user.create({
                    data: {
                        email: ownerEmail,
                        name: 'Platform Owner',
                        password: hashedPassword,
                        role: Role.OWNER,
                        avatar: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=256&q=80',
                    },
                });
                this.logger.log(`Initial Owner created: ${newOwner.email} (Password: ${defaultPassword})`);
                await this.prisma.auditLog.create({
                    data: {
                        action: 'SYSTEM_INITIALIZED',
                        details: 'Yoters Admin Portal security initialized with Owner credentials.',
                        ipAddress: '127.0.0.1',
                        userAgent: 'System Seed Service',
                        userId: newOwner.id,
                    },
                });
                this.logger.log(`Initial Owner verified: ${newOwner.email}`);
            }
            else {
                this.logger.log(`Owner already exists: ${existingOwner.email}`);
            }
        }
        catch (error) {
            this.logger.error('Failed to initialize owner:', error);
        }
    }
    async login(loginDto, ipAddress, userAgent) {
        const { email, password } = loginDto;
        const user = await this.prisma.user.findUnique({
            where: { email: email.toLowerCase().trim() },
        });
        if (!user) {
            throw new UnauthorizedException('Invalid email or password.');
        }
        const isPasswordValid = await bcrypt.compare(password, user.password);
        if (!isPasswordValid) {
            throw new UnauthorizedException('Invalid email or password.');
        }
        if (user.role !== Role.OWNER) {
            await this.prisma.auditLog.create({
                data: {
                    action: 'UNAUTHORIZED_LOGIN_ATTEMPT',
                    details: `User with role ${user.role} attempted to access Owner portal.`,
                    ipAddress: ipAddress || 'Unknown',
                    userAgent: userAgent || 'Unknown',
                    userId: user.id,
                },
            });
            throw new ForbiddenException('Access Denied: This administrative portal is strictly restricted to the platform owner only.');
        }
        if (!user.isActive) {
            throw new ForbiddenException('Owner account is currently deactivated. Contact platform security.');
        }
        const updatedUser = await this.prisma.user.update({
            where: { id: user.id },
            data: { lastLoginAt: new Date() },
        });
        await this.prisma.auditLog.create({
            data: {
                action: 'OWNER_LOGIN_SUCCESS',
                details: 'Platform owner authenticated successfully.',
                ipAddress: ipAddress || '127.0.0.1',
                userAgent: userAgent || 'Browser',
                userId: user.id,
            },
        });
        const payload = {
            sub: user.id,
            email: user.email,
            role: user.role,
        };
        const accessToken = this.jwtService.sign(payload);
        return {
            accessToken,
            user: {
                id: updatedUser.id,
                email: updatedUser.email,
                name: updatedUser.name,
                role: updatedUser.role,
                avatar: updatedUser.avatar,
                lastLoginAt: updatedUser.lastLoginAt,
            },
        };
    }
    async getProfile(userId) {
        const user = await this.prisma.user.findUnique({
            where: { id: userId },
            select: {
                id: true,
                email: true,
                name: true,
                role: true,
                avatar: true,
                lastLoginAt: true,
                createdAt: true,
            },
        });
        if (!user) {
            throw new UnauthorizedException('User not found');
        }
        return user;
    }
    async logout(userId, ipAddress) {
        await this.prisma.auditLog.create({
            data: {
                action: 'OWNER_LOGOUT',
                details: 'Platform owner logged out.',
                ipAddress: ipAddress || '127.0.0.1',
                userId,
            },
        });
        return { success: true, message: 'Logged out successfully' };
    }
};
AuthService = AuthService_1 = __decorate([
    Injectable(),
    __metadata("design:paramtypes", [PrismaService,
        JwtService,
        ConfigService])
], AuthService);
export { AuthService };
//# sourceMappingURL=auth.service.js.map