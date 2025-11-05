import { Module, forwardRef } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { Transaction, TransactionSchema } from './transaction.schema';
import { TransactionsService } from './transactions.service';
import { CreateOrderCommandProcessor } from '../orders/create-order.processor';
import { UpdateProductQuantityCommandProcessor } from '../products/update-product-quantity.processor';
import { ICommandProcessor } from '../commands/command-processor.interface';
import { OrdersModule } from '../orders/orders.module';
import { ProductsModule } from '../products/products.module';

@Module({
  imports: [
    MongooseModule.forFeature([
      { name: Transaction.name, schema: TransactionSchema },
    ]),
    forwardRef(() => OrdersModule),
    forwardRef(() => ProductsModule),
  ],
  providers: [
    TransactionsService,
    {
      provide: 'COMMAND_PROCESSORS',
      useFactory: (
        createOrderProcessor: CreateOrderCommandProcessor,
        updateProductProcessor: UpdateProductQuantityCommandProcessor,
      ): ICommandProcessor[] => {
        return [createOrderProcessor, updateProductProcessor];
      },
      inject: [CreateOrderCommandProcessor, UpdateProductQuantityCommandProcessor],
    },
  ],
  exports: [TransactionsService, MongooseModule],
})
export class TransactionsModule {}
