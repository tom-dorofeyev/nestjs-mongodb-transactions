import { Injectable, Inject } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { ICommand } from '../commands/command.interface';
import { ICommandProcessor } from '../commands/command-processor.interface';
import { Transaction, TransactionDocument } from './transaction.schema';
import { TransactionStatus } from './transaction-status.enum';

enum TransactionProcessAction {
  Commit = 'Commit',
  RollBack = 'RollBack',
}

@Injectable()
export class TransactionsService {
  constructor(
    @InjectModel(Transaction.name)
    private readonly transactionModel: Model<TransactionDocument>,
    @Inject('COMMAND_PROCESSORS')
    private readonly commandProcessors: ICommandProcessor[],
  ) {}

  async initTransaction(transactionCommands: ICommand[]): Promise<Transaction> {
    if (!transactionCommands || transactionCommands.length === 0) {
      throw new Error("Commands can't be null or empty");
    }

    const transaction = new this.transactionModel({
      commands: transactionCommands,
      status: TransactionStatus.Pending,
    });

    await transaction.save();

    return transaction;
  }

  async commitTransaction(transaction: Transaction): Promise<void> {
    await this.processTransaction(transaction, TransactionProcessAction.Commit);

    transaction.status = TransactionStatus.Completed;

    await this.transactionModel.findByIdAndUpdate(transaction.transactionId, {
      status: TransactionStatus.Completed,
    });
  }

  async rollBackTransaction(transaction: Transaction): Promise<void> {
    await this.processTransaction(
      transaction,
      TransactionProcessAction.RollBack,
    );

    transaction.status = TransactionStatus.RolledBack;

    await this.transactionModel.findByIdAndUpdate(transaction.transactionId, {
      status: TransactionStatus.RolledBack,
    });
  }

  private async processTransaction(
    transaction: Transaction,
    action: TransactionProcessAction,
  ): Promise<void> {
    if (!transaction.transactionId) {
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
