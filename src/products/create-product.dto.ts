import { ApiProperty, ApiPropertyOptional } from '@nestjs/swagger';

export class CreateProductDto {
  @ApiProperty({ description: 'The name of the product' })
  name: string;

  @ApiPropertyOptional({ description: 'The description of the product' })
  description?: string;

  @ApiPropertyOptional({ description: 'The amount of product in stock', default: 0 })
  inStockAmount?: number;
}
