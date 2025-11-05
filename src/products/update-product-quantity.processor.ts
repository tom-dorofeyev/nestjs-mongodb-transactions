import { Injectable } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ICommand } from '../commands/command.interface';
import { ICommandProcessor } from '../commands/command-processor.interface';
import { CommandOperator } from '../commands/command-operator.enum';
import { Transaction } from '../transactions/transaction.schema';
import { Product, ProductDocument } from './product.schema';
import { UpdateProductQuantityCommand } from './update-product-quantity.command';

@Injectable()
export class UpdateProductQuantityCommandProcessor
  implements ICommandProcessor
{
  constructor(
    @InjectModel(Product.name)
    private readonly productModel: Model<ProductDocument>,
  ) {}

  canProcess(command: ICommand): boolean {
    return command instanceof UpdateProductQuantityCommand;
  }

  async process(command: ICommand, transaction: Transaction): Promise<void> {
    const processedCommand = this.validateCommand(command);

    await this.productModel.findOneAndUpdate(
      { productId: processedCommand.product.productId },
      {
        $inc: { inStockAmount: processedCommand.value },
        $push: { transactions: transaction.transactionId },
      },
    );
  }

  async rollBack(command: ICommand, transaction: Transaction): Promise<void> {
    const processedCommand = this.validateCommand(command);

    const savedProduct = await this.productModel.findOne({
      productId: processedCommand.product.productId,
    });

    if (!savedProduct || !savedProduct.transactions?.length) {
      return;
    }

    if (!savedProduct.transactions.includes(transaction.transactionId)) {
      return;
    }

    await this.productModel.findOneAndUpdate(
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
