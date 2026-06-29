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
exports.ProductClientService = void 0;
const common_1 = require("@nestjs/common");
const axios_1 = require("@nestjs/axios");
const rxjs_1 = require("rxjs");
let ProductClientService = class ProductClientService {
    constructor(http) {
        this.http = http;
        this.baseUrl = process.env.PRODUCT_SERVICE_URL ?? 'http://localhost:3001';
        this.headers = {
            'Content-Type': 'application/json',
            'x-service-api-key': process.env.SERVICE_API_KEY ?? '',
        };
    }
    async getProduct(id) {
        try {
            const { data } = await (0, rxjs_1.firstValueFrom)(this.http.get(`${this.baseUrl}/products/${id}`, { headers: this.headers }));
            return data;
        }
        catch {
            throw new common_1.ServiceUnavailableException('Product service unavailable');
        }
    }
    async decrementStock(id, quantity) {
        try {
            const { data } = await (0, rxjs_1.firstValueFrom)(this.http.patch(`${this.baseUrl}/products/${id}/stock`, { decrementBy: quantity }, { headers: this.headers }));
            return data;
        }
        catch {
            throw new common_1.ServiceUnavailableException('Failed to decrement stock');
        }
    }
};
exports.ProductClientService = ProductClientService;
exports.ProductClientService = ProductClientService = __decorate([
    (0, common_1.Injectable)(),
    __metadata("design:paramtypes", [axios_1.HttpService])
], ProductClientService);
//# sourceMappingURL=product-client.service.js.map