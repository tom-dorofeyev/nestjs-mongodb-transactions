import { ICommand } from '../commands/command.interface';
import { Transaction } from './transaction.schema';

export interface ITransactionsService {
  initTransaction(transactionCommands: ICommand[]): Promise<Transaction>;
  commitTransaction(transaction: Transaction): Promise<void>;
  rollBackTransaction(transaction: Transaction): Promise<void>;
}

export const TRANSACTIONS_SERVICE = Symbol('ITransactionsService');
