import { Product } from './product.schema';

export interface IProductRepository {
  create(productData: Partial<Product>): Promise<Product>;
  findAll(): Promise<Product[]>;
  findOne(query: Partial<Product>): Promise<Product | null>;
  findOneAndUpdate(
    query: Partial<Product>,
    update: {
      $inc?: { inStockAmount: number };
      $push?: { transactions: string };
      $pull?: { transactions: string };
    },
  ): Promise<void>;
  deleteMany(query: Partial<Product>): Promise<void>;
  insertMany(products: Partial<Product>[]): Promise<void>;
}

export const PRODUCT_REPOSITORY = Symbol('IProductRepository');
