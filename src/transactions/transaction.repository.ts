import { Model } from 'mongoose';
import { Transaction, TransactionDocument } from './transaction.schema';
import { ITransactionRepository } from './transaction.repository.interface';
import { TransactionStatus } from './transaction-status.enum';
import { ICommand } from '../commands/command.interface';
import { AbstractMongooseRepository } from '../common/abstract-mongoose.repository';

export class MongooseTransactionRepository
  extends AbstractMongooseRepository<Transaction, TransactionDocument>
  implements ITransactionRepository
{
  constructor(transactionModel: Model<TransactionDocument>) {
    super(transactionModel);
  }

  async create(transactionData: {
    commands: ICommand[];
    status: TransactionStatus;
  }): Promise<Transaction> {
    return super.create(transactionData);
  }

  async findByIdAndUpdate(
    id: string,
    update: { status: TransactionStatus },
  ): Promise<void> {
    await super.findByIdAndUpdate(id, update);
  }
}
