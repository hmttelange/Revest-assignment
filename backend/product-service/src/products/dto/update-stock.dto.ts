import { IsInt, IsOptional, Min } from 'class-validator';

export class UpdateStockDto {
  @IsOptional()
  @IsInt()
  @Min(1)
  decrementBy?: number;

  @IsOptional()
  @IsInt()
  @Min(1)
  incrementBy?: number;
}
