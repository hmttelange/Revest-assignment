import { Response } from 'express';
import { UsersService } from '../users/users.service';
import { SessionService } from './session.service';
import { LoginDto, SignupDto } from './dto/auth.dto';
export declare class AuthService {
    private readonly usersService;
    private readonly sessionService;
    constructor(usersService: UsersService, sessionService: SessionService);
    private getCookieOptions;
    signup(dto: SignupDto, res: Response): Promise<{
        user: {
            id: string;
            fullName: string;
            email: string;
            gender: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
        };
    }>;
    login(dto: LoginDto, res: Response): Promise<{
        user: {
            id: string;
            fullName: string;
            email: string;
            gender: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
        };
    }>;
    logout(sessionId: string | undefined, res: Response): Promise<{
        ok: boolean;
    }>;
    me(sessionId: string): Promise<{
        userId: string;
        email: string;
        fullName: string;
        user: {
            id: string;
            fullName: string;
            email: string;
            gender: string | null;
            isActive: boolean;
            createdAt: Date;
            updatedAt: Date;
        };
    } | null>;
}
