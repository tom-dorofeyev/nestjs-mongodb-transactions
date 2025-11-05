import { Module } from '@nestjs/common';
import { MongooseModule } from '@nestjs/mongoose';
import { ConfigModule } from '@nestjs/config';
import { ProductsModule } from './products/products.module';
import { OrdersModule } from './orders/orders.module';
import { TransactionsModule } from './transactions/transactions.module';
import { DatabaseInitializerService } from './database/database-initializer.service';
import { Product, ProductSchema } from './products/product.schema';

@Module({
  imports: [
    ConfigModule.forRoot({
      isGlobal: true,
    }),
    MongooseModule.forRoot(
      process.env.MONGODB_URI || 'mongodb://localhost:27017/transactions',
    ),
    MongooseModule.forFeature([
      { name: Product.name, schema: ProductSchema },
    ]),
    ProductsModule,
    OrdersModule,
    TransactionsModule,
  ],
  providers: [DatabaseInitializerService],
})
export class AppModule {}
