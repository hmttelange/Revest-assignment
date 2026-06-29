"use strict";
var __decorate = (this && this.__decorate) || function (decorators, target, key, desc) {
    var c = arguments.length, r = c < 3 ? target : desc === null ? desc = Object.getOwnPropertyDescriptor(target, key) : desc, d;
    if (typeof Reflect === "object" && typeof Reflect.decorate === "function") r = Reflect.decorate(decorators, target, key, desc);
    else for (var i = decorators.length - 1; i >= 0; i--) if (d = decorators[i]) r = (c < 3 ? d(r) : c > 3 ? d(target, key, r) : d(target, key)) || r;
    return c > 3 && r && Object.defineProperty(target, key, r), r;
};
var __metadata = (this && this.__metadata) || function (k, v) {
    if (typeof Reflect === "object" && typeof Reflect.metadata === "function") return Reflect.metadata(k, v);
};
var __param = (this && this.__param) || function (paramIndex, decorator) {
    return function (target, key) { decorator(target, key, paramIndex); }
};
Object.defineProperty(exports, "__esModule", { value: true });
exports.UsersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const bcrypt = require("bcrypt");
const user_entity_1 = require("./entities/user.entity");
let UsersService = class UsersService {
    constructor(usersRepo) {
        this.usersRepo = usersRepo;
    }
    sanitizeUser(user) {
        const { passwordHash: _, ...safe } = user;
        return safe;
    }
    async create(dto) {
        const existing = await this.usersRepo.findOne({ where: { email: dto.email } });
        if (existing)
            throw new common_1.ConflictException('Email already registered');
        const user = this.usersRepo.create({
            fullName: dto.fullName,
            email: dto.email,
            gender: dto.gender ?? null,
            passwordHash: await bcrypt.hash(dto.password, 10),
        });
        return this.usersRepo.save(user);
    }
    async adminCreate(dto) {
        return this.create(dto);
    }
    findAll() {
        return this.usersRepo.find({ order: { createdAt: 'DESC' } });
    }
    async findOne(id) {
        const user = await this.usersRepo.findOne({ where: { id } });
        if (!user)
            throw new common_1.NotFoundException(`User ${id} not found`);
        return user;
    }
    async findByEmailWithPassword(email) {
        return this.usersRepo
            .createQueryBuilder('user')
            .addSelect('user.passwordHash')
            .where('user.email = :email', { email })
            .getOne();
    }
    async update(id, dto) {
        const user = await this.findOne(id);
        if (dto.fullName)
            user.fullName = dto.fullName;
        if (dto.email)
            user.email = dto.email;
        if (dto.gender !== undefined)
            user.gender = dto.gender;
        if (dto.password)
            user.passwordHash = await bcrypt.hash(dto.password, 10);
        return this.usersRepo.save(user);
    }
    async remove(id) {
        const user = await this.findOne(id);
        user.isActive = false;
        return this.usersRepo.save(user);
    }
    async validateCredentials(email, password) {
        const user = await this.findByEmailWithPassword(email);
        if (!user || !user.isActive) {
            throw new common_1.UnauthorizedException('Invalid credentials');
        }
        const valid = await bcrypt.compare(password, user.passwordHash);
        if (!valid)
            throw new common_1.UnauthorizedException('Invalid credentials');
        return user;
    }
};
exports.UsersService = UsersService;
exports.UsersService = UsersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(user_entity_1.User)),
    __metadata("design:paramtypes", [typeorm_2.Repository])
], UsersService);
//# sourceMappingURL=users.service.js.map