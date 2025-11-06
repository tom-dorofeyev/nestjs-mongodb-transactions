import { Module } from '@nestjs/common';
import { MongooseModule, getModelToken } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductSchema, ProductDocument } from './product.schema';
import { UpdateProductQuantityCommandProcessor } from './update-product-quantity.processor';
import { ProductsService } from './products.service';
import { PRODUCTS_SERVICE } from './products.service.interface';
import { ProductsController } from './products.controller';
import { IProductRepository } from './product.repository.interface';
import { MongooseProductRepository } from './product.repository';

@Module({
  imports: [
    MongooseModule.forFeature([{ name: Product.name, schema: ProductSchema }]),
  ],
  controllers: [ProductsController],
  providers: [
    {
      provide: IProductRepository,
      useFactory: (productModel: Model<ProductDocument>) => {
        return new MongooseProductRepository(productModel);
      },
      inject: [getModelToken(Product.name)],
    },
    {
      provide: PRODUCTS_SERVICE,
      useFactory: (productRepository: IProductRepository) => {
        return new ProductsService(productRepository);
      },
      inject: [IProductRepository],
    },
    {
      provide: UpdateProductQuantityCommandProcessor,
      useFactory: (productRepository: IProductRepository) => {
        return new UpdateProductQuantityCommandProcessor(productRepository);
      },
      inject: [IProductRepository],
    },
  ],
  exports: [
    MongooseModule,
    PRODUCTS_SERVICE,
    UpdateProductQuantityCommandProcessor,
    IProductRepository,
  ],
})
export class ProductsModule {}
