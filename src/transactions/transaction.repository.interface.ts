import { Transaction } from './transaction.schema';
import { TransactionStatus } from './transaction-status.enum';
import { ICommand } from '../commands/command.interface';

export abstract class ITransactionRepository {
  abstract create(transactionData: {
    commands: ICommand[];
    status: TransactionStatus;
  }): Promise<Transaction>;
  abstract findByIdAndUpdate(
    id: string,
    update: { status: TransactionStatus },
  ): Promise<void>;
}
