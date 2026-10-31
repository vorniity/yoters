import { OnModuleInit } from '@nestjs/common';
import { JwtService } from '@nestjs/jwt';
import { ConfigService } from '@nestjs/config';
import { PrismaService } from '../prisma/prisma.service.js';
import { LoginDto } from './dto/login.dto.js';
export declare class AuthService implements OnModuleInit {
    private readonly prisma;
    private readonly jwtService;
    private readonly configService;
    private readonly logger;
    constructor(prisma: PrismaService, jwtService: JwtService, configService: ConfigService);
    onModuleInit(): Promise<void>;
    seedOwnerAndInitialData(): Promise<void>;
    login(loginDto: LoginDto, ipAddress?: string, userAgent?: string): Promise<{
        accessToken: string;
        user: {
            id: string;
            email: string;
            name: string;
            role: import(".prisma/client").$Enums.Role;
            avatar: string | null;
            lastLoginAt: Date | null;
        };
    }>;
    getProfile(userId: string): Promise<{
        email: string;
        id: string;
        name: string;
        role: import(".prisma/client").$Enums.Role;
        avatar: string | null;
        lastLoginAt: Date | null;
        createdAt: Date;
    }>;
    logout(userId: string, ipAddress?: string): Promise<{
        success: boolean;
        message: string;
    }>;
}
