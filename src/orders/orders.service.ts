import { Injectable } from '@nestjs/common';
import { ICommand } from '../commands/command.interface';
import { CommandOperator } from '../commands/command-operator.enum';
import { OrderedProduct } from '../products/ordered-product.dto';
import { UpdateProductQuantityCommand } from '../products/update-product-quantity.command';
import { TransactionsService } from '../transactions/transactions.service';
import { CreateOrderCommand } from './create-order.command';

@Injectable()
export class OrdersService {
  constructor(private readonly transactionsService: TransactionsService) {}

  async createOrder(
    customerId: string,
    productsAndAmounts: OrderedProduct[],
  ): Promise<void> {
    const createOrderTransactionCommands: ICommand[] = [];

    const createOrderCommand = new CreateOrderCommand();
    createOrderCommand.customerId = customerId;
    createOrderCommand.products = productsAndAmounts;

    createOrderTransactionCommands.push(createOrderCommand);

    for (const productAndAmount of productsAndAmounts) {
      const updateCommand = new UpdateProductQuantityCommand();
      updateCommand.product = productAndAmount.product;
      updateCommand.operator = CommandOperator.Add;
      updateCommand.value = -productAndAmount.quantity;
      createOrderTransactionCommands.push(updateCommand);
    }

    const createOrderTransaction = await this.transactionsService.initTransaction(
      createOrderTransactionCommands,
    );

    try {
      await this.transactionsService.commitTransaction(createOrderTransaction);
    } catch (error) {
      await this.transactionsService.rollBackTransaction(
        createOrderTransaction,
      );
      throw error;
    }
  }
}
