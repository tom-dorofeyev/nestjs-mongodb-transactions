import { Module } from '@nestjs/common';
import { MongooseModule, getModelToken } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { TransactionsModule } from '../transactions/transactions.module';
import { TRANSACTIONS_SERVICE } from '../transactions/transactions.service.interface';
import { ProductsModule } from '../products/products.module';
import { PRODUCT_REPOSITORY } from '../products/product.repository.interface';
import { Order, OrderSchema, OrderDocument } from './order.schema';
import { CreateOrderCommandProcessor } from './create-order.processor';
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
      provide: CreateOrderCommandProcessor,
      useFactory: (orderRepository) => {
        return new CreateOrderCommandProcessor(orderRepository);
      },
      inject: [ORDER_REPOSITORY],
    },
    {
      provide: ORDERS_SERVICE,
      useFactory: (
        transactionsService,
        productRepository,
      ) => {
        return new OrdersService(transactionsService, productRepository);
      },
      inject: [TRANSACTIONS_SERVICE, PRODUCT_REPOSITORY],
    },
  ],
  exports: [ORDERS_SERVICE, CreateOrderCommandProcessor, MongooseModule],
})
export class OrdersModule {}
