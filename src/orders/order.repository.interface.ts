import { Order } from './order.schema';

export interface IOrderRepository {
  create(orderData: Partial<Order>): Promise<Order>;
  findOne(query: Partial<Omit<Order, 'transactions'>> & { transactions?: string | string[] }): Promise<Order | null>;
  deleteOne(query: Partial<Order>): Promise<void>;
}
