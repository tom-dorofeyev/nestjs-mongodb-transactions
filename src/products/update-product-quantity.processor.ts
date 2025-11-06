import { Inject } from '@nestjs/common';
import { ICommand } from '../commands/command.interface';
import { ICommandProcessor } from '../commands/command-processor.interface';
import { CommandOperator } from '../commands/command-operator.enum';
import { Transaction } from '../transactions/transaction.schema';
import { UpdateProductQuantityCommand } from './update-product-quantity.command';
import { IProductRepository, PRODUCT_REPOSITORY } from './product.repository.interface';

export class UpdateProductQuantityCommandProcessor
  implements ICommandProcessor
{
  constructor(
    @Inject(PRODUCT_REPOSITORY) private readonly productRepository: IProductRepository,
  ) {}

  canProcess(command: ICommand): boolean {
    return command instanceof UpdateProductQuantityCommand;
  }

  async process(command: ICommand, transaction: Transaction): Promise<void> {
    const processedCommand = this.validateCommand(command);

    await this.productRepository.findOneAndUpdate(
      { id: processedCommand.product.id },
      {
        $inc: { inStockAmount: processedCommand.value },
        $push: { transactions: transaction.id },
      },
    );
  }

  async rollBack(command: ICommand, transaction: Transaction): Promise<void> {
    const processedCommand = this.validateCommand(command);

    const savedProduct = await this.productRepository.findOne({
      id: processedCommand.product.id,
    });

    if (
      !savedProduct ||
      !savedProduct.transactions?.length ||
      !savedProduct.transactions.includes(transaction.id)
    )
      return;

    await this.productRepository.findOneAndUpdate(
      { id: processedCommand.product.id },
      {
        $inc: { inStockAmount: -processedCommand.value },
        $pull: { transactions: transaction.id },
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
