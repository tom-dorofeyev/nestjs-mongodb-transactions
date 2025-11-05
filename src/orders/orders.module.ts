import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { TransactionsModule } from '../transactions/transactions.module';
import { Order, OrderSchema } from './order.schema';
import { CreateOrderCommandProcessor } from './create-order.processor';
import { OrdersService } from './orders.service';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Order.name, schema: OrderSchema }]),
    TransactionsModule,
  ],
  providers: [OrdersService, CreateOrderCommandProcessor],
  exports: [OrdersService, CreateOrderCommandProcessor, MongooseModule],
})
export class OrdersModule {}
