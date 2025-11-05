import { Transaction } from './transaction.schema';
import { TransactionStatus } from './transaction-status.enum';
import { ICommand } from '../commands/command.interface';

export interface ITransactionRepository {
  create(transactionData: {
    commands: ICommand[];
    status: TransactionStatus;
  }): Promise<Transaction>;
  findByIdAndUpdate(
    transactionId: string,
    update: { status: TransactionStatus },
  ): Promise<void>;
}
