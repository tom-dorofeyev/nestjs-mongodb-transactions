import { Module } from '@nestjs/common';
import { MongooseModule, getModelToken } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { TransactionsModule } from '../transactions/transactions.module';
import { TransactionsService } from '../transactions/transactions.service';
import { TRANSACTIONS_SERVICE } from '../transactions/transactions.service.interface';
import { TRANSACTION_REPOSITORY } from '../transactions/transaction.repository.interface';
import { ProductsModule } from '../products/products.module';
import { PRODUCT_REPOSITORY } from '../products/product.repository.interface';
import { ICommandProcessor } from '../commands/command-processor.interface';
import { Order, OrderSchema, OrderDocument } from './order.schema';
import { CreateOrderCommandProcessor } from './create-order.processor';
import { UpdateProductQuantityCommandProcessor } from '../products/update-product-quantity.processor';
import { OrdersService } from './orders.service';
import { ORDERS_SERVICE } from './orders.service.interface';
import { OrdersController } from './orders.controller';
import { ORDER_REPOSITORY } from './order.repository.interface';
import { MongooseOrderRepository } from './order.repository';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Order.name, schema: OrderSchema }]),
    TransactionsModule,
    ProductsModule,
  ],
  controllers: [OrdersController],
  providers: [
    {
      provide: ORDER_REPOSITORY,
      useFactory: (orderModel: Model<OrderDocument>) => {
        return new MongooseOrderRepository(orderModel);
      },
      inject: [getModelToken(Order.name)],
    },
    {
      provide: TRANSACTIONS_SERVICE,
      useFactory: (
        transactionRepository,
        orderRepository,
        productRepository,
      ) => {
        const commandProcessors: ICommandProcessor[] = [
          new CreateOrderCommandProcessor(orderRepository),
          new UpdateProductQuantityCommandProcessor(productRepository),
        ];
        return new TransactionsService(
          transactionRepository,
          commandProcessors,
        );
      },
      inject: [TRANSACTION_REPOSITORY, ORDER_REPOSITORY, PRODUCT_REPOSITORY],
    },
    {
      provide: ORDERS_SERVICE,
      useFactory: (transactionsService, productRepository) => {
        return new OrdersService(transactionsService, productRepository);
      },
      inject: [TRANSACTIONS_SERVICE, PRODUCT_REPOSITORY],
    },
  ],
  exports: [ORDERS_SERVICE, MongooseModule, ORDER_REPOSITORY],
})
export class OrdersModule {}
