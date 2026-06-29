import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Order } from './entities/order.entity';
import { OrderItem } from './entities/order-item.entity';
import { OrderStatus } from './entities/order-status.enum';
import { CreateOrderDto, UpdateOrderDto } from './dto/order.dto';
import { ProductClientService } from '../product-client/product-client.service';
import { UserClientService } from '../user-client/user-client.service';
import { generateOrderNumber } from './utils/order-number.util';

@Injectable()
export class OrdersService {
  constructor(
    @InjectRepository(Order)
    private readonly ordersRepo: Repository<Order>,
    private readonly productClient: ProductClientService,
    private readonly userClient: UserClientService,
  ) {}

  async createOrder(userId: string, userFullName: string, userEmail: string, dto: CreateOrderDto) {
    const user = await this.userClient.getUser(userId);
    if (!user.isActive) {
      throw new BadRequestException('User is inactive');
    }

    const lineItems: OrderItem[] = [];
    let totalAmount = 0;

    for (const item of dto.items) {
      const product = await this.productClient.getProduct(item.productId);
      if (!product.isActive) {
        throw new BadRequestException(`Product ${product.name} is not active`);
      }
      if (product.stockQuantity < item.quantity) {
        throw new BadRequestException(`Insufficient stock for ${product.name}`);
      }

      const unitPrice = Number(product.price);
      const subtotal = unitPrice * item.quantity;
      totalAmount += subtotal;

      const orderItem = new OrderItem();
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
      orderNumber: generateOrderNumber(),
      createdByUserId: userId,
      createdByName: userFullName,
      createdByEmail: userEmail,
      status: OrderStatus.PENDING,
      totalAmount,
      items: lineItems,
    });

    return this.ordersRepo.save(order);
  }

  findAll(userId?: string) {
    const where = userId ? { createdByUserId: userId } : {};
    return this.ordersRepo.find({
      where,
      order: { createdAt: 'DESC' },
    });
  }

  async findOne(id: string) {
    const order = await this.ordersRepo.findOne({
      where: { id },
    });
    if (!order) throw new NotFoundException(`Order ${id} not found`);
    return order;
  }

  async findOneWithProducts(id: string) {
    const order = await this.findOne(id);
    const enrichedItems = await Promise.all(
      order.items.map(async (item) => {
        try {
          const product = await this.productClient.getProduct(item.productId);
          return { ...item, productDetails: product };
        } catch {
          return { ...item, productDetails: null };
        }
      }),
    );
    return { ...order, items: enrichedItems };
  }

  async update(id: string, dto: UpdateOrderDto) {
    const order = await this.findOne(id);
    if (dto.status) order.status = dto.status;
    return this.ordersRepo.save(order);
  }

  async cancel(id: string) {
    const order = await this.findOne(id);
    order.status = OrderStatus.CANCELLED;
    return this.ordersRepo.save(order);
  }
}
