import { Model } from 'mongoose';
import { Order, OrderDocument } from './order.schema';
import { IOrderRepository } from './order.repository.interface';
import { AbstractMongooseRepository } from '../common/abstract-mongoose.repository';

export class MongooseOrderRepository
  extends AbstractMongooseRepository<Order, OrderDocument>
  implements IOrderRepository
{
  constructor(orderModel: Model<OrderDocument>) {
    super(orderModel);
  }

  async deleteOne(order: Order): Promise<void> {
    await this.model.deleteOne({ id: order.id });
  }
}
