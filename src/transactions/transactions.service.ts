import { Inject } from '@nestjs/common';
import { ICommand } from '../commands/command.interface';
import { ICommandProcessor } from '../commands/command-processor.interface';
import { Transaction } from './transaction.schema';
import { TransactionStatus } from './transaction-status.enum';
import { ITransactionRepository, TRANSACTION_REPOSITORY } from './transaction.repository.interface';
import { ITransactionsService } from './transactions.service.interface';

enum TransactionProcessAction {
  Commit = 'Commit',
  RollBack = 'RollBack',
}

export class TransactionsService implements ITransactionsService {
  constructor(
    @Inject(TRANSACTION_REPOSITORY)
    private readonly transactionRepository: ITransactionRepository,
    private readonly commandProcessors: ICommandProcessor[],
  ) {}

  async initTransaction(transactionCommands: ICommand[]): Promise<Transaction> {
    if (!transactionCommands || transactionCommands.length === 0) {
      throw new Error("Commands can't be null or empty");
    }

    return this.transactionRepository.create({
      commands: transactionCommands,
      status: TransactionStatus.Pending,
    });
  }

  async commitTransaction(transaction: Transaction): Promise<void> {
    await this.processTransaction(transaction, TransactionProcessAction.Commit);

    transaction.status = TransactionStatus.Completed;

    await this.transactionRepository.findByIdAndUpdate(transaction.id, {
      status: TransactionStatus.Completed,
    });
  }

  async rollBackTransaction(transaction: Transaction): Promise<void> {
    await this.processTransaction(
      transaction,
      TransactionProcessAction.RollBack,
    );

    transaction.status = TransactionStatus.RolledBack;

    await this.transactionRepository.findByIdAndUpdate(transaction.id, {
      status: TransactionStatus.RolledBack,
    });
  }

  private async processTransaction(
    transaction: Transaction,
    action: TransactionProcessAction,
  ): Promise<void> {
    if (!transaction.id) {
      throw new Error('Only initialized transactions can be processed');
    }

    for (const command of transaction.commands) {
      const commandProcessor = this.commandProcessors.find((p) =>
        p.canProcess(command),
      );

      if (!commandProcessor) {
        throw new Error('Corresponding command processor was not initialized');
      }

      switch (action) {
        case TransactionProcessAction.Commit:
          await commandProcessor.process(command, transaction);
          break;
        case TransactionProcessAction.RollBack:
          await commandProcessor.rollBack(command, transaction);
          break;
        default:
          throw new Error('TransactionProcessAction must be provided');
      }
    }
  }
}
