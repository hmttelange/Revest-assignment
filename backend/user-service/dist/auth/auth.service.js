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
Object.defineProperty(exports, "__esModule", { value: true });
exports.AuthService = void 0;
const common_1 = require("@nestjs/common");
const users_service_1 = require("../users/users.service");
const session_service_1 = require("./session.service");
let AuthService = class AuthService {
    constructor(usersService, sessionService) {
        this.usersService = usersService;
        this.sessionService = sessionService;
    }
    getCookieOptions() {
        const maxAge = Number(process.env.SESSION_TTL_SECONDS ?? 86400) * 1000;
        return {
            httpOnly: true,
            secure: process.env.NODE_ENV === 'production',
            sameSite: 'lax',
            path: '/',
            maxAge,
        };
    }
    async signup(dto, res) {
        const user = await this.usersService.create(dto);
        const sessionId = await this.sessionService.createSession(user);
        const cookieName = process.env.SESSION_COOKIE_NAME ?? 'sessionId';
        res.cookie(cookieName, sessionId, this.getCookieOptions());
        return { user: this.usersService.sanitizeUser(user) };
    }
    async login(dto, res) {
        const user = await this.usersService.validateCredentials(dto.email, dto.password);
        const sessionId = await this.sessionService.createSession(user);
        const cookieName = process.env.SESSION_COOKIE_NAME ?? 'sessionId';
        res.cookie(cookieName, sessionId, this.getCookieOptions());
        return { user: this.usersService.sanitizeUser(user) };
    }
    async logout(sessionId, res) {
        if (sessionId) {
            await this.sessionService.deleteSession(sessionId);
        }
        const cookieName = process.env.SESSION_COOKIE_NAME ?? 'sessionId';
        res.clearCookie(cookieName, { path: '/' });
        return { ok: true };
    }
    async me(sessionId) {
        const session = await this.sessionService.getSession(sessionId);
        if (!session)
            return null;
        const user = await this.usersService.findOne(session.userId);
        return {
            userId: session.userId,
            email: session.email,
            fullName: session.fullName,
            user: this.usersService.sanitizeUser(user),
        };
    }
};
exports.AuthService = AuthService;
exports.AuthService = AuthService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [users_service_1.UsersService,
        session_service_1.SessionService])
], AuthService);
//# sourceMappingURL=auth.service.js.map