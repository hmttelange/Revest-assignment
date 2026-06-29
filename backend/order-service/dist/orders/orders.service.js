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
exports.OrdersService = void 0;
const common_1 = require("@nestjs/common");
const typeorm_1 = require("@nestjs/typeorm");
const typeorm_2 = require("typeorm");
const order_entity_1 = require("./entities/order.entity");
const order_item_entity_1 = require("./entities/order-item.entity");
const order_status_enum_1 = require("./entities/order-status.enum");
const product_client_service_1 = require("../product-client/product-client.service");
const user_client_service_1 = require("../user-client/user-client.service");
const order_number_util_1 = require("./utils/order-number.util");
let OrdersService = class OrdersService {
    constructor(ordersRepo, productClient, userClient) {
        this.ordersRepo = ordersRepo;
        this.productClient = productClient;
        this.userClient = userClient;
    }
    async createOrder(userId, userFullName, userEmail, dto) {
        const user = await this.userClient.getUser(userId);
        if (!user.isActive) {
            throw new common_1.BadRequestException('User is inactive');
        }
        const lineItems = [];
        let totalAmount = 0;
        for (const item of dto.items) {
            const product = await this.productClient.getProduct(item.productId);
            if (!product.isActive) {
                throw new common_1.BadRequestException(`Product ${product.name} is not active`);
            }
            if (product.stockQuantity < item.quantity) {
                throw new common_1.BadRequestException(`Insufficient stock for ${product.name}`);
            }
            const unitPrice = Number(product.price);
            const subtotal = unitPrice * item.quantity;
            totalAmount += subtotal;
            const orderItem = new order_item_entity_1.OrderItem();
            orderItem.productId = product.id;
            orderItem.productName = product.name;
            orderItem.unitPrice = unitPrice;
            orderItem.quantity = item.quantity;
            orderItem.subtotal = subtotal;
            lineItems.push(orderItem);
        }
        for (const item of dto.items) {
            await this.productClient.decrementStock(item.productId, item.quantity);
        }
        const order = this.ordersRepo.create({
            orderNumber: (0, order_number_util_1.generateOrderNumber)(),
            createdByUserId: userId,
            createdByName: userFullName,
            createdByEmail: userEmail,
            status: order_status_enum_1.OrderStatus.PENDING,
            totalAmount,
            items: lineItems,
        });
        return this.ordersRepo.save(order);
    }
    findAll(userId) {
        const where = userId ? { createdByUserId: userId } : {};
        return this.ordersRepo.find({
            where,
            order: { createdAt: 'DESC' },
        });
    }
    async findOne(id) {
        const order = await this.ordersRepo.findOne({
            where: { id },
        });
        if (!order)
            throw new common_1.NotFoundException(`Order ${id} not found`);
        return order;
    }
    async findOneWithProducts(id) {
        const order = await this.findOne(id);
        const enrichedItems = await Promise.all(order.items.map(async (item) => {
            try {
                const product = await this.productClient.getProduct(item.productId);
                return { ...item, productDetails: product };
            }
            catch {
                return { ...item, productDetails: null };
            }
        }));
        return { ...order, items: enrichedItems };
    }
    async update(id, dto) {
        const order = await this.findOne(id);
        if (dto.status)
            order.status = dto.status;
        return this.ordersRepo.save(order);
    }
    async cancel(id) {
        const order = await this.findOne(id);
        order.status = order_status_enum_1.OrderStatus.CANCELLED;
        return this.ordersRepo.save(order);
    }
};
exports.OrdersService = OrdersService;
exports.OrdersService = OrdersService = __decorate([
    (0, common_1.Injectable)(),
    __param(0, (0, typeorm_1.InjectRepository)(order_entity_1.Order)),
    __metadata("design:paramtypes", [typeorm_2.Repository,
        product_client_service_1.ProductClientService,
        user_client_service_1.UserClientService])
], OrdersService);
//# sourceMappingURL=orders.service.js.map