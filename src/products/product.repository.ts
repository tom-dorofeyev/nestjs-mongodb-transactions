import { Model } from 'mongoose';
import { Product, ProductDocument } from './product.schema';
import { IProductRepository } from './product.repository.interface';

export class MongooseProductRepository implements IProductRepository {
  constructor(private readonly productModel: Model<ProductDocument>) {}

  async create(productData: Partial<Product>): Promise<Product> {
    const createdProduct = new this.productModel(productData);
    return createdProduct.save();
  }

  async findAll(): Promise<Product[]> {
    return this.productModel.find().exec();
  }

  async findOne(query: Partial<Product>): Promise<Product | null> {
    return this.productModel.findOne(query);
  }

  async findOneAndUpdate(
    query: Partial<Product>,
    update: {
      $inc?: { inStockAmount: number };
      $push?: { transactions: string };
      $pull?: { transactions: string };
    },
  ): Promise<void> {
    await this.productModel.findOneAndUpdate(query, update);
  }

  async deleteMany(query: Partial<Product>): Promise<void> {
    await this.productModel.deleteMany(query);
  }

  async insertMany(products: Partial<Product>[]): Promise<void> {
    await this.productModel.insertMany(products);
  }
}
