import { Module } from '@nestjs/common';
import { MongooseModule, getModelToken } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import {
  Transaction,
  TransactionSchema,
  TransactionDocument,
} from './transaction.schema';
import { TRANSACTION_REPOSITORY } from './transaction.repository.interface';
import { MongooseTransactionRepository } from './transaction.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Transaction.name, schema: TransactionSchema },
    ]),
  ],
  providers: [
    {
      provide: TRANSACTION_REPOSITORY,
      useFactory: (transactionModel: Model<TransactionDocument>) => {
        return new MongooseTransactionRepository(transactionModel);
      },
      inject: [getModelToken(Transaction.name)],
    },
  ],
  exports: [TRANSACTION_REPOSITORY, MongooseModule],
})
export class TransactionsModule {}
