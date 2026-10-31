import { AuthService } from './auth.service.js';
import { LoginDto } from './dto/login.dto.js';
export declare class AuthController {
    private readonly authService;
    constructor(authService: AuthService);
    login(loginDto: LoginDto, ip: string, userAgent: string): Promise<{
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
    getProfile(req: any): Promise<{
        email: string;
        id: string;
        name: string;
        role: import(".prisma/client").$Enums.Role;
        avatar: string | null;
        lastLoginAt: Date | null;
        createdAt: Date;
    }>;
    logout(req: any, ip: string): Promise<{
        success: boolean;
        message: string;
    }>;
}
