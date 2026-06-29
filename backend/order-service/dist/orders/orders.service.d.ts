import { Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { OrderStatus } from './entities/order-status.enum';
import { CreateOrderDto, UpdateOrderDto } from './dto/order.dto';
import { ProductClientService } from '../product-client/product-client.service';
import { UserClientService } from '../user-client/user-client.service';
export declare class OrdersService {
    private readonly ordersRepo;
    private readonly productClient;
    private readonly userClient;
    constructor(ordersRepo: Repository<Order>, productClient: ProductClientService, userClient: UserClientService);
    createOrder(userId: string, userFullName: string, userEmail: string, dto: CreateOrderDto): Promise<Order>;
    findAll(userId?: string): Promise<Order[]>;
    findOne(id: string): Promise<Order>;
    findOneWithProducts(id: string): Promise<{
        items: ({
            productDetails: import("../common/interfaces").ProductSnapshot;
            id: string;
            orderId: string;
            order: Order;
            productId: string;
            productName: string;
            unitPrice: number;
            quantity: number;
            subtotal: number;
        } | {
            productDetails: null;
            id: string;
            orderId: string;
            order: Order;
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
        status: OrderStatus;
        totalAmount: number;
        createdAt: Date;
        updatedAt: Date;
    }>;
    update(id: string, dto: UpdateOrderDto): Promise<Order>;
    cancel(id: string): Promise<Order>;
}
