import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { ProductsModule } from './products/products.module';
import { OrdersModule } from './orders/orders.module';
import { TransactionsModule } from './transactions/transactions.module';
import { DatabaseInitializerService } from './database/database-initializer.service';
import { PRODUCT_REPOSITORY } from './products/product.repository.interface';
import { LoggingMiddleware } from './common/middleware';
import { ORDER_REPOSITORY } from './orders/order.repository.interface';
import { TRANSACTION_REPOSITORY } from './transactions/transaction.repository.interface';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MongooseModule.forRoot(
      process.env.MONGODB_URI || 'mongodb://localhost:27017/transactions',
    ),
    ProductsModule,
    OrdersModule,
    TransactionsModule,
  ],
  providers: [
    {
      provide: DatabaseInitializerService,
      useFactory: (
        productRepository,
        orderRepository,
        transactionRepository,
      ) => {
        return new DatabaseInitializerService(
          productRepository,
          orderRepository,
          transactionRepository,
        );
      },
      inject: [PRODUCT_REPOSITORY, ORDER_REPOSITORY, TRANSACTION_REPOSITORY],
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggingMiddleware).forRoutes('*');
  }
}
