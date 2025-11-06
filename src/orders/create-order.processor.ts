import { Inject } from '@nestjs/common';
import { ICommand } from '../commands/command.interface';
import { ICommandProcessor } from '../commands/command-processor.interface';
import { Transaction } from '../transactions/transaction.schema';
import { CreateOrderCommand } from './create-order.command';
import { OrderStatus } from './order-status.enum';
import { IOrderRepository, ORDER_REPOSITORY } from './order.repository.interface';

export class CreateOrderCommandProcessor implements ICommandProcessor {
  constructor(
    @Inject(ORDER_REPOSITORY) private readonly orderRepository: IOrderRepository,
  ) {}

  canProcess(command: ICommand): boolean {
    return command instanceof CreateOrderCommand;
  }

  async process(command: ICommand, transaction: Transaction): Promise<void> {
    const processedCommand = command as CreateOrderCommand;

    if (!processedCommand) {
      throw new Error('Unsupported or empty command passed to processor');
    }

    await this.orderRepository.create({
      customerId: processedCommand.customerId,
      productsAndQuantity: processedCommand.products,
      status: OrderStatus.Pending,
      transactions: [transaction.id],
    });
  }

  async rollBack(command: ICommand, transaction: Transaction): Promise<void> {
    const processedCommand = command as CreateOrderCommand;

    if (!processedCommand) {
      throw new Error('Unsupported or empty command passed to processor');
    }

    const insertedOrder = await this.orderRepository.findOne({
      transactions: transaction.id,
      customerId: processedCommand.customerId,
    });

    if (insertedOrder) {
      await this.orderRepository.deleteOne({ id: insertedOrder.id });
    }
  }
}
