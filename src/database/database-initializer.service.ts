import { Injectable, OnModuleInit } from '@nestjs/common';
import { IProductRepository } from '../products/product.repository.interface';
import { IOrderRepository } from 'src/orders/order.repository.interface';
import { ITransactionRepository } from 'src/transactions/transaction.repository.interface';

@Injectable()
export class DatabaseInitializerService implements OnModuleInit {
  constructor(
    private readonly productRepository: IProductRepository,
    private readonly orderRepository: IOrderRepository,
    private readonly transactionRepository: ITransactionRepository,
  ) {}

  async onModuleInit() {
    await this.initTestDb();
  }

  private async initTestDb(): Promise<void> {
    await this.transactionRepository.deleteMany({});
    await this.orderRepository.deleteMany({});
    await this.productRepository.deleteMany({});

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

    await this.productRepository.insertMany(products);

    console.log('Test database initialized with sample products');
  }
}
