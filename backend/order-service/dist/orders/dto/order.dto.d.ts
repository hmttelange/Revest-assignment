import { OrderStatus } from '../entities/order-status.enum';
export declare class CreateOrderItemDto {
    productId: string;
    quantity: number;
}
export declare class CreateOrderDto {
    items: CreateOrderItemDto[];
}
export declare class UpdateOrderDto {
    status?: OrderStatus;
}
