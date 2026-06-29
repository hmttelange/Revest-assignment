import {
  BadRequestException,
  Injectable,
  NotFoundException,
} from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { Repository } from 'typeorm';
import { Product } from './entities/product.entity';
import { CreateProductDto } from './dto/create-product.dto';
import { UpdateProductDto } from './dto/update-product.dto';
import { UpdateStockDto } from './dto/update-stock.dto';

@Injectable()
export class ProductsService {
  constructor(
    @InjectRepository(Product)
    private readonly repo: Repository<Product>,
  ) {}

  create(dto: CreateProductDto) {
    const product = this.repo.create(dto);
    return this.repo.save(product);
  }

  findAll(category?: string, isActive?: boolean) {
    const where: Record<string, unknown> = {};
    if (category) where.category = category;
    if (isActive !== undefined) where.isActive = isActive;
    return this.repo.find({ where, order: { createdAt: 'DESC' } });
  }

  async findOne(id: string) {
    const product = await this.repo.findOne({ where: { id } });
    if (!product) throw new NotFoundException(`Product ${id} not found`);
    return product;
  }

  async update(id: string, dto: UpdateProductDto) {
    const product = await this.findOne(id);
    Object.assign(product, dto);
    return this.repo.save(product);
  }

  async remove(id: string) {
    const product = await this.findOne(id);
    product.isActive = false;
    return this.repo.save(product);
  }

  async updateStock(id: string, dto: UpdateStockDto) {
    if (dto.decrementBy) {
      const result = await this.repo
        .createQueryBuilder()
        .update(Product)
        .set({ stockQuantity: () => `stock_quantity - ${dto.decrementBy}` })
        .where('id = :id AND stock_quantity >= :decrementBy', {
          id,
          decrementBy: dto.decrementBy,
        })
        .execute();
      if (result.affected === 0) {
        throw new BadRequestException('Insufficient stock');
      }
    } else if (dto.incrementBy) {
      await this.repo
        .createQueryBuilder()
        .update(Product)
        .set({ stockQuantity: () => `stock_quantity + ${dto.incrementBy}` })
        .where('id = :id', { id })
        .execute();
    } else {
      throw new BadRequestException('Provide decrementBy or incrementBy');
    }
    return this.findOne(id);
  }
}
