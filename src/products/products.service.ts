import { Injectable } from '@nestjs/common';
import { Product } from './product.schema';
import { CreateProductDto } from './create-product.dto';
import { IProductRepository } from './product.repository.interface';

@Injectable()
export class ProductsService {
  constructor(private readonly productRepository: IProductRepository) {}

  async create(createProductDto: CreateProductDto): Promise<Product> {
    return this.productRepository.create(createProductDto);
  }

  async findAll(): Promise<Product[]> {
    return this.productRepository.findAll();
  }
}
