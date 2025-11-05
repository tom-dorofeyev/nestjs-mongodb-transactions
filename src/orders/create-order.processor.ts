import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ICommand } from '../commands/command.interface';
import { ICommandProcessor } from '../commands/command-processor.interface';
import { Transaction } from '../transactions/transaction.schema';
import { Order, OrderDocument } from './order.schema';
import { CreateOrderCommand } from './create-order.command';
import { OrderStatus } from './order-status.enum';

@Injectable()
export class CreateOrderCommandProcessor implements ICommandProcessor {
  constructor(
    @InjectModel(Order.name)
    private readonly orderModel: Model<OrderDocument>,
  ) {}

  canProcess(command: ICommand): boolean {
    return command instanceof CreateOrderCommand;
  }

  async process(command: ICommand, transaction: Transaction): Promise<void> {
    const processedCommand = command as CreateOrderCommand;

    if (!processedCommand) {
      throw new Error('Unsupported or empty command passed to processor');
    }

    const order = new this.orderModel({
      customerId: processedCommand.customerId,
      productsAndQuantity: processedCommand.products,
      status: OrderStatus.Pending,
      transactions: [transaction.transactionId],
    });

    await order.save();
  }

  async rollBack(command: ICommand, transaction: Transaction): Promise<void> {
    const processedCommand = command as CreateOrderCommand;

    if (!processedCommand) {
      throw new Error('Unsupported or empty command passed to processor');
    }

    const insertedOrder = await this.orderModel.findOne({
      transactions: transaction.transactionId,
      customerId: processedCommand.customerId,
    });

    if (insertedOrder) {
      await this.orderModel.deleteOne({ _id: insertedOrder._id });
    }
  }
}
