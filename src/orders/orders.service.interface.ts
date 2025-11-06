import { CreateOrderDto } from './create-order.dto';

export interface IOrdersService {
  placeOrder(createOrderDto: CreateOrderDto): Promise<void>;
}

export const ORDERS_SERVICE = Symbol('IOrdersService');
