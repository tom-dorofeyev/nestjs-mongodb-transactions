import { Module, NestModule, MiddlewareConsumer } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { ProductsModule } from './products/products.module';
import { OrdersModule } from './orders/orders.module';
import { TransactionsModule } from './transactions/transactions.module';
import { DatabaseInitializerService } from './database/database-initializer.service';
import { IProductRepository } from './products/product.repository.interface';
import { LoggingMiddleware } from './common/middleware';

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
      useFactory: (productRepository: IProductRepository) => {
        return new DatabaseInitializerService(productRepository);
      },
      inject: ['IProductRepository'],
    },
  ],
})
export class AppModule implements NestModule {
  configure(consumer: MiddlewareConsumer) {
    consumer.apply(LoggingMiddleware).forRoutes('*');
  }
}
