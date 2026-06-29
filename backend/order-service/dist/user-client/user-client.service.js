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
exports.UserClientService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const rxjs_1 = require("rxjs");
let UserClientService = class UserClientService {
    constructor(http) {
        this.http = http;
        this.baseUrl = process.env.USER_SERVICE_URL ?? 'http://localhost:3003';
        this.headers = {
            'Content-Type': 'application/json',
            'x-service-api-key': process.env.SERVICE_API_KEY ?? '',
        };
    }
    async getUser(id) {
        try {
            const { data } = await (0, rxjs_1.firstValueFrom)(this.http.get(`${this.baseUrl}/users/${id}`, { headers: this.headers }));
            return data;
        }
        catch {
            throw new common_1.ServiceUnavailableException('User service unavailable');
        }
    }
};
exports.UserClientService = UserClientService;
exports.UserClientService = UserClientService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService])
], UserClientService);
//# sourceMappingURL=user-client.service.js.map