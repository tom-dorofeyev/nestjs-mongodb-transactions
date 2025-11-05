import { Model } from 'mongoose';
import { Transaction, TransactionDocument } from './transaction.schema';
import { ITransactionRepository } from './transaction.repository.interface';
import { TransactionStatus } from './transaction-status.enum';
import { ICommand } from '../commands/command.interface';

export class MongooseTransactionRepository implements ITransactionRepository {
  constructor(private readonly transactionModel: Model<TransactionDocument>) {}

  async create(transactionData: {
    commands: ICommand[];
    status: TransactionStatus;
  }): Promise<Transaction> {
    const transaction = new this.transactionModel(transactionData);
    await transaction.save();
    return transaction;
  }

  async findByIdAndUpdate(
    transactionId: string,
    update: { status: TransactionStatus },
  ): Promise<void> {
    await this.transactionModel.findByIdAndUpdate(transactionId, update);
  }
}
