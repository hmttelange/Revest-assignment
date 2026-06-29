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
exports.SessionService = void 0;
const common_1 = require("@nestjs/common");
const ioredis_1 = require("ioredis");
const crypto_1 = require("crypto");
let SessionService = class SessionService {
    constructor() {
        this.redis = new ioredis_1.default(process.env.REDIS_URL ?? 'redis://localhost:6379');
        this.ttlSeconds = Number(process.env.SESSION_TTL_SECONDS ?? 86400);
    }
    async onModuleDestroy() {
        await this.redis.quit();
    }
    async createSession(user) {
        const sessionId = (0, crypto_1.randomUUID)();
        const now = Date.now();
        const payload = {
            userId: user.id,
            email: user.email,
            fullName: user.fullName,
            createdAt: new Date(now).toISOString(),
            expiresAt: new Date(now + this.ttlSeconds * 1000).toISOString(),
        };
        await this.redis.set(`session:${sessionId}`, JSON.stringify(payload), 'EX', this.ttlSeconds);
        return sessionId;
    }
    async getSession(sessionId) {
        const raw = await this.redis.get(`session:${sessionId}`);
        return raw ? JSON.parse(raw) : null;
    }
    async deleteSession(sessionId) {
        await this.redis.del(`session:${sessionId}`);
    }
};
exports.SessionService = SessionService;
exports.SessionService = SessionService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [])
], SessionService);
//# sourceMappingURL=session.service.js.map