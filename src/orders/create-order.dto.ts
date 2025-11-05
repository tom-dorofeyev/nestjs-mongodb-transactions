import { ApiProperty } from '@nestjs/swagger';

export class OrderProductDto {
  @ApiProperty({ description: 'The ID of the product to order' })
  productId: string;

  @ApiProperty({ description: 'The quantity to order' })
  quantity: number;
}

export class CreateOrderDto {
  @ApiProperty({ description: 'The ID of the customer placing the order' })
  customerId: string;

  @ApiProperty({
    description: 'List of products and quantities to order',
    type: [OrderProductDto],
  })
  products: OrderProductDto[];
}
