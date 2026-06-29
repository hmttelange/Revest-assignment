import { OrderItem } from './order-item.entity';
import { OrderStatus } from './order-status.enum';
export declare class Order {
    id: string;
    orderNumber: string;
    createdByUserId: string;
    createdByName: string;
    createdByEmail: string;
    status: OrderStatus;
    totalAmount: number;
    items: OrderItem[];
    createdAt: Date;
    updatedAt: Date;
}
