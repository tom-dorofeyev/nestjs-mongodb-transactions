import { Module } from '@nestjs/common';
import { MongooseModule, getModelToken } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductSchema, ProductDocument } from './product.schema';
import { ProductsService } from './products.service';
import { PRODUCTS_SERVICE } from './products.service.interface';
import { ProductsController } from './products.controller';
import { PRODUCT_REPOSITORY } from './product.repository.interface';
import { MongooseProductRepository } from './product.repository';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Product.name, schema: ProductSchema }]),
  ],
  controllers: [ProductsController],
  providers: [
    {
      provide: PRODUCT_REPOSITORY,
      useFactory: (productModel: Model<ProductDocument>) => {
        return new MongooseProductRepository(productModel);
      },
      inject: [getModelToken(Product.name)],
    },
    {
      provide: PRODUCTS_SERVICE,
      useFactory: (productRepository) => {
        return new ProductsService(productRepository);
      },
      inject: [PRODUCT_REPOSITORY],
    },
  ],
  exports: [MongooseModule, PRODUCTS_SERVICE, PRODUCT_REPOSITORY],
})
export class ProductsModule {}
