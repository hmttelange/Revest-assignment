import { SignupDto } from '../../auth/dto/auth.dto';
export declare class CreateUserDto extends SignupDto {
}
declare const UpdateUserDto_base: import("@nestjs/mapped-types").MappedType<Partial<SignupDto>>;
export declare class UpdateUserDto extends UpdateUserDto_base {
    fullName?: string;
    email?: string;
    gender?: string;
}
export declare class AdminCreateUserDto {
    fullName: string;
    email: string;
    password: string;
    gender?: string;
}
export {};
