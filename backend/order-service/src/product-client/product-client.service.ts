import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { ProductSnapshot } from '../common/interfaces';

@Injectable()
export class ProductClientService {
  private readonly baseUrl = process.env.PRODUCT_SERVICE_URL ?? 'http://localhost:3001';
  private readonly headers = {
    'Content-Type': 'application/json',
    'x-service-api-key': process.env.SERVICE_API_KEY ?? '',
  };

  constructor(private readonly http: HttpService) {}

  async getProduct(id: string): Promise<ProductSnapshot> {
    try {
      const { data } = await firstValueFrom(
        this.http.get(`${this.baseUrl}/products/${id}`, { headers: this.headers }),
      );
      return data;
    } catch {
      throw new ServiceUnavailableException('Product service unavailable');
    }
  }

  async decrementStock(id: string, quantity: number) {
    try {
      const { data } = await firstValueFrom(
        this.http.patch(
          `${this.baseUrl}/products/${id}/stock`,
          { decrementBy: quantity },
          { headers: this.headers },
        ),
      );
      return data;
    } catch {
      throw new ServiceUnavailableException('Failed to decrement stock');
    }
  }
}
