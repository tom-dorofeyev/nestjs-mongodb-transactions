import { Injectable } from '@nestjs/common';
import { ICommand } from '../commands/command.interface';
import { ICommandProcessor } from '../commands/command-processor.interface';
import { CommandOperator } from '../commands/command-operator.enum';
import { Transaction } from '../transactions/transaction.schema';
import { UpdateProductQuantityCommand } from './update-product-quantity.command';
import { IProductRepository } from './product.repository.interface';

@Injectable()
export class UpdateProductQuantityCommandProcessor
  implements ICommandProcessor
{
  constructor(private readonly productRepository: IProductRepository) {}

  canProcess(command: ICommand): boolean {
    return command instanceof UpdateProductQuantityCommand;
  }

  async process(command: ICommand, transaction: Transaction): Promise<void> {
    const processedCommand = this.validateCommand(command);

    await this.productRepository.findOneAndUpdate(
      { productId: processedCommand.product.productId },
      {
        $inc: { inStockAmount: processedCommand.value },
        $push: { transactions: transaction.transactionId },
      },
    );
  }

  async rollBack(command: ICommand, transaction: Transaction): Promise<void> {
    const processedCommand = this.validateCommand(command);

    const savedProduct = await this.productRepository.findOne({
      productId: processedCommand.product.productId,
    });

    if (!savedProduct || !savedProduct.transactions?.length) {
      return;
    }

    if (!savedProduct.transactions.includes(transaction.transactionId)) {
      return;
    }

    await this.productRepository.findOneAndUpdate(
      { productId: processedCommand.product.productId },
      {
        $inc: { inStockAmount: -processedCommand.value },
        $pull: { transactions: transaction.transactionId },
      },
    );
  }

  private validateCommand(command: ICommand): UpdateProductQuantityCommand {
    const validatedCommand = command as UpdateProductQuantityCommand;

    if (
      !validatedCommand ||
      validatedCommand.operator !== CommandOperator.Add
    ) {
      throw new Error(
        'Unsupported command or command-operator passed to processor',
      );
    }

    return validatedCommand;
  }
}
