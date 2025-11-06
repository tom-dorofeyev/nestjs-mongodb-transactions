import { Module } from '@nestjs/common';
import { MongooseModule, getModelToken } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { TransactionsModule } from '../transactions/transactions.module';
import { TRANSACTIONS_SERVICE } from '../transactions/transactions.service.interface';
import { ProductsModule } from '../products/products.module';
import { IProductRepository } from '../products/product.repository.interface';
import { Order, OrderSchema, OrderDocument } from './order.schema';
import { CreateOrderCommandProcessor } from './create-order.processor';
import { OrdersService } from './orders.service';
import { ORDERS_SERVICE } from './orders.service.interface';
import { OrdersController } from './orders.controller';
import { IOrderRepository } from './order.repository.interface';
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
      provide: IOrderRepository,
      useFactory: (orderModel: Model<OrderDocument>) => {
        return new MongooseOrderRepository(orderModel);
      },
      inject: [getModelToken(Order.name)],
    },
    {
      provide: CreateOrderCommandProcessor,
      useFactory: (orderRepository: IOrderRepository) => {
        return new CreateOrderCommandProcessor(orderRepository);
      },
      inject: [IOrderRepository],
    },
    {
      provide: ORDERS_SERVICE,
      useFactory: (
        transactionsService,
        productRepository: IProductRepository,
      ) => {
        return new OrdersService(transactionsService, productRepository);
      },
      inject: [TRANSACTIONS_SERVICE, IProductRepository],
    },
  ],
  exports: [ORDERS_SERVICE, CreateOrderCommandProcessor, MongooseModule],
})
export class OrdersModule {}
