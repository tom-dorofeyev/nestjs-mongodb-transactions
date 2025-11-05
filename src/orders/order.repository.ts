import { Model } from 'mongoose';
import { Order, OrderDocument } from './order.schema';
import { IOrderRepository } from './order.repository.interface';

export class MongooseOrderRepository implements IOrderRepository {
  constructor(private readonly orderModel: Model<OrderDocument>) {}

  async create(orderData: Partial<Order>): Promise<Order> {
    const order = new this.orderModel(orderData);
    await order.save();
    return order;
  }

  async findOne(query: Partial<Order> & { transactions?: string }): Promise<Order | null> {
    return this.orderModel.findOne(query);
  }

  async deleteOne(order: Order): Promise<void> {
    await this.orderModel.deleteOne({ orderId: order.orderId });
  }
}
