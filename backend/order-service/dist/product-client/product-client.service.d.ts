import { HttpService } from '@nestjs/axios';
import { ProductSnapshot } from '../common/interfaces';
export declare class ProductClientService {
    private readonly http;
    private readonly baseUrl;
    private readonly headers;
    constructor(http: HttpService);
    getProduct(id: string): Promise<ProductSnapshot>;
    decrementStock(id: string, quantity: number): Promise<any>;
}
