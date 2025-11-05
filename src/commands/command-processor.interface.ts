import { ICommand } from './command.interface';
import { Transaction } from '../transactions/transaction.schema';

export interface ICommandProcessor {
  canProcess(command: ICommand): boolean;
  process(command: ICommand, transaction: Transaction): Promise<void>;
  rollBack(command: ICommand, transaction: Transaction): Promise<void>;
}
