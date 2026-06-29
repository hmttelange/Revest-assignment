import { HttpService } from '@nestjs/axios';
import { UserSnapshot } from '../common/interfaces';
export declare class UserClientService {
    private readonly http;
    private readonly baseUrl;
    private readonly headers;
    constructor(http: HttpService);
    getUser(id: string): Promise<UserSnapshot>;
}
