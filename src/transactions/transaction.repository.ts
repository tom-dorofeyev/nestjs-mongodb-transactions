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
}
