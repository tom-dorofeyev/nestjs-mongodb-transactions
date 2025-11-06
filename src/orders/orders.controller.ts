import { Controller, Post, Body, Inject } from '@nestjs/common';
import { ApiTags, ApiOperation, ApiResponse } from '@nestjs/swagger';
import { IOrdersService, ORDERS_SERVICE } from './orders.service.interface';
import { CreateOrderDto } from './create-order.dto';
import {
  HttpException,
  InternalServerErrorException,
} from '../common/exceptions';

@ApiTags('orders')
@Controller('orders')
export class OrdersController {
  constructor(
    @Inject(ORDERS_SERVICE) private readonly ordersService: IOrdersService,
  ) {}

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
      if (error instanceof HttpException) {
        throw error;
      }
      throw new InternalServerErrorException();
    }
  }
}
