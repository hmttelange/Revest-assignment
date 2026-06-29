import { Injectable, ServiceUnavailableException } from '@nestjs/common';
import { HttpService } from '@nestjs/axios';
import { firstValueFrom } from 'rxjs';
import { UserSnapshot } from '../common/interfaces';

@Injectable()
export class UserClientService {
  private readonly baseUrl = process.env.USER_SERVICE_URL ?? 'http://localhost:3003';
  private readonly headers = {
    'Content-Type': 'application/json',
    'x-service-api-key': process.env.SERVICE_API_KEY ?? '',
  };

  constructor(private readonly http: HttpService) {}

  async getUser(id: string): Promise<UserSnapshot> {
    try {
      const { data } = await firstValueFrom(
        this.http.get(`${this.baseUrl}/users/${id}`, { headers: this.headers }),
      );
      return data;
    } catch {
      throw new ServiceUnavailableException('User service unavailable');
    }
  }
}
