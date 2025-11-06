import { Order } from './order.schema';

export interface IOrderRepository {
  create(orderData: Partial<Order>): Promise<Order>;
  findOne(query: Partial<Omit<Order, 'transactions'>> & { transactions?: string | string[] }): Promise<Order | null>;
  deleteOne(query: Partial<Order>): Promise<void>;
  deleteMany(query: Partial<Order>): Promise<void>;
}

export const ORDER_REPOSITORY = Symbol('IOrderRepository');
