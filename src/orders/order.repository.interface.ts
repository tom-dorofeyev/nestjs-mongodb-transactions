import { Order } from './order.schema';

export abstract class IOrderRepository {
  abstract create(orderData: Partial<Order>): Promise<Order>;
  abstract findOne(query: Partial<Omit<Order, 'transactions'>> & { transactions?: string | string[] }): Promise<Order | null>;
  abstract deleteOne(query: Partial<Order>): Promise<void>;
}
