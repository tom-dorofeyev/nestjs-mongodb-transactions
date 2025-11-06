import { Module, forwardRef } from '@nestjs/common';
import { MongooseModule, getModelToken } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Transaction, TransactionSchema, TransactionDocument } from './transaction.schema';
import { TransactionsService } from './transactions.service';
import { TRANSACTIONS_SERVICE } from './transactions.service.interface';
import { CreateOrderCommandProcessor } from '../orders/create-order.processor';
import { UpdateProductQuantityCommandProcessor } from '../products/update-product-quantity.processor';
import { ICommandProcessor } from '../commands/command-processor.interface';
import { OrdersModule } from '../orders/orders.module';
import { ProductsModule } from '../products/products.module';
import { ITransactionRepository } from './transaction.repository.interface';
import { MongooseTransactionRepository } from './transaction.repository';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Transaction.name, schema: TransactionSchema },
    ]),
    forwardRef(() => OrdersModule),
    forwardRef(() => ProductsModule),
  ],
  providers: [
    {
      provide: ITransactionRepository,
      useFactory: (transactionModel: Model<TransactionDocument>) => {
        return new MongooseTransactionRepository(transactionModel);
      },
      inject: [getModelToken(Transaction.name)],
    },
    {
      provide: TRANSACTIONS_SERVICE,
      useFactory: (
        transactionRepository: ITransactionRepository,
        createOrderProcessor: CreateOrderCommandProcessor,
        updateProductProcessor: UpdateProductQuantityCommandProcessor,
      ) => {
        const commandProcessors: ICommandProcessor[] = [
          createOrderProcessor,
          updateProductProcessor,
        ];
        return new TransactionsService(transactionRepository, commandProcessors);
      },
      inject: [
        ITransactionRepository,
        CreateOrderCommandProcessor,
        UpdateProductQuantityCommandProcessor,
      ],
    },
  ],
  exports: [TRANSACTIONS_SERVICE, MongooseModule],
})
export class TransactionsModule {}
