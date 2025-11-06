import { Product } from './product.schema';
import { CreateProductDto } from './create-product.dto';
import { IProductRepository } from './product.repository.interface';
import { IProductsService } from './products.service.interface';

export class ProductsService implements IProductsService {
  constructor(private readonly productRepository: IProductRepository) {}

  async create(createProductDto: CreateProductDto): Promise<Product> {
    return this.productRepository.create(createProductDto);
  }

  async findAll(): Promise<Product[]> {
    return this.productRepository.findAll();
  }
}
