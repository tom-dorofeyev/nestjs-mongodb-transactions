import { Injectable, OnModuleInit } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { Product, ProductDocument } from '../products/product.schema';

@Injectable()
export class DatabaseInitializerService implements OnModuleInit {
  constructor(
    @InjectModel(Product.name)
    private readonly productModel: Model<ProductDocument>,
  ) {}

  async onModuleInit() {
    await this.initTestDb();
  }

  private async initTestDb(): Promise<void> {
    await this.productModel.deleteMany({});

    const products = [
      {
        name: 'Laptop',
        description: 'High-performance laptop',
        inStockAmount: 10,
      },
      {
        name: 'Mouse',
        description: 'Wireless mouse',
        inStockAmount: 50,
      },
      {
        name: 'Keyboard',
        description: 'Mechanical keyboard',
        inStockAmount: 30,
      },
    ];

    await this.productModel.insertMany(products);

    console.log('Test database initialized with sample products');
  }
}
