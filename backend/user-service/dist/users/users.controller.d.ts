import { Request } from 'express';
import { UsersService } from './users.service';
import { AdminCreateUserDto, UpdateUserDto } from './dto/user.dto';
export declare class UsersController {
    private readonly usersService;
    constructor(usersService: UsersService);
    adminCreate(dto: AdminCreateUserDto): Promise<{
        id: string;
        fullName: string;
        email: string;
        gender: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findAll(): Promise<{
        id: string;
        fullName: string;
        email: string;
        gender: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }[]>;
    findOne(id: string): Promise<{
        id: string;
        fullName: string;
        email: string;
        gender: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: string, dto: UpdateUserDto, req: Request): Promise<{
        id: string;
        fullName: string;
        email: string;
        gender: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
    remove(id: string): Promise<{
        id: string;
        fullName: string;
        email: string;
        gender: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    }>;
}
