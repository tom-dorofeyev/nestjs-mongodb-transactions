import { Product } from './product.schema';

export abstract class IProductRepository {
  abstract create(productData: Partial<Product>): Promise<Product>;
  abstract findAll(): Promise<Product[]>;
  abstract findOne(query: Partial<Product>): Promise<Product | null>;
  abstract findOneAndUpdate(
    query: Partial<Product>,
    update: {
      $inc?: { inStockAmount: number };
      $push?: { transactions: string };
      $pull?: { transactions: string };
    },
  ): Promise<void>;
  abstract deleteMany(query: Partial<Product>): Promise<void>;
  abstract insertMany(products: Partial<Product>[]): Promise<void>;
}
