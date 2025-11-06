import { Product } from './product.schema';
import { CreateProductDto } from './create-product.dto';

export interface IProductsService {
  create(createProductDto: CreateProductDto): Promise<Product>;
  findAll(): Promise<Product[]>;
}

export const PRODUCTS_SERVICE = Symbol('IProductsService');
