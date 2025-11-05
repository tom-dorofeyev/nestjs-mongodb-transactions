import { Controller, Post, Body } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { OrdersService } from './orders.service';
import { CreateOrderDto } from './create-order.dto';
import { InternalServerErrorException } from '../common/exceptions';

@ApiTags('orders')
@Controller('orders')
export class OrdersController {
  constructor(private readonly ordersService: OrdersService) {}

  @Post()
  @ApiOperation({ summary: 'Place a new order' })
  @ApiResponse({
    status: 201,
    description: 'The order has been successfully placed.',
  })
  @ApiResponse({ status: 400, description: 'Bad Request.' })
  @ApiResponse({ status: 404, description: 'Product not found.' })
  async placeOrder(@Body() createOrderDto: CreateOrderDto): Promise<void> {
    try {
      await this.ordersService.placeOrder(createOrderDto);
    } catch (error) {
      throw new InternalServerErrorException();
    }
  }
}
