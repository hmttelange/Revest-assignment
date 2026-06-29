import { Repository } from 'typeorm';
import { User } from './entities/user.entity';
import { SignupDto } from '../auth/dto/auth.dto';
import { AdminCreateUserDto, UpdateUserDto } from './dto/user.dto';
export declare class UsersService {
    private readonly usersRepo;
    constructor(usersRepo: Repository<User>);
    sanitizeUser(user: User): {
        id: string;
        fullName: string;
        email: string;
        gender: string | null;
        isActive: boolean;
        createdAt: Date;
        updatedAt: Date;
    };
    create(dto: SignupDto): Promise<User>;
    adminCreate(dto: AdminCreateUserDto): Promise<User>;
    findAll(): Promise<User[]>;
    findOne(id: string): Promise<User>;
    findByEmailWithPassword(email: string): Promise<User | null>;
    update(id: string, dto: UpdateUserDto): Promise<User>;
    remove(id: string): Promise<User>;
    validateCredentials(email: string, password: string): Promise<User>;
}
