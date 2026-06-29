import { OrdersService } from './orders.service';
import { CreateOrderDto, UpdateOrderDto } from './dto/order.dto';
import { JwtPayload } from '../common/interfaces';
export declare class OrdersController {
    private readonly ordersService;
    constructor(ordersService: OrdersService);
    create(dto: CreateOrderDto, user: JwtPayload): Promise<import("./entities/order.entity").Order>;
    findAll(user: JwtPayload): Promise<import("./entities/order.entity").Order[]>;
    findOneWithProducts(id: string): Promise<{
        items: ({
            productDetails: import("../common/interfaces").ProductSnapshot;
            id: string;
            orderId: string;
            order: import("./entities/order.entity").Order;
            productId: string;
            productName: string;
            unitPrice: number;
            quantity: number;
            subtotal: number;
        } | {
            productDetails: null;
            id: string;
            orderId: string;
            order: import("./entities/order.entity").Order;
            productId: string;
            productName: string;
            unitPrice: number;
            quantity: number;
            subtotal: number;
        })[];
        id: string;
        orderNumber: string;
        createdByUserId: string;
        createdByName: string;
        createdByEmail: string;
        status: import("./entities/order-status.enum").OrderStatus;
        totalAmount: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    findOne(id: string): Promise<import("./entities/order.entity").Order>;
    update(id: string, dto: UpdateOrderDto): Promise<import("./entities/order.entity").Order>;
    cancel(id: string): Promise<import("./entities/order.entity").Order>;
}
