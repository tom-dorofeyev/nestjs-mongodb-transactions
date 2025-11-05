import { ApiProperty } from '@nestjs/swagger';
import { IsString, IsNotEmpty, IsNumber, Min, IsArray, ValidateNested, ArrayMinSize, Type } from '../common/validators';

export class OrderProductDto {
  @ApiProperty({ description: 'The ID of the product to order' })
  @IsString()
  @IsNotEmpty()
  productId: string;

  @ApiProperty({ description: 'The quantity to order' })
  @IsNumber()
  @Min(1)
  quantity: number;
}

export class CreateOrderDto {
  @ApiProperty({ description: 'The ID of the customer placing the order' })
  @IsString()
  @IsNotEmpty()
  customerId: string;

  @ApiProperty({
    description: 'List of products and quantities to order',
    type: [OrderProductDto],
  })
  @IsArray()
  @ArrayMinSize(1)
  @ValidateNested({ each: true })
  @Type(() => OrderProductDto)
  products: OrderProductDto[];
}
