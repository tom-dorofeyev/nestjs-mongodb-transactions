import { Model } from 'mongoose';
import { Product, ProductDocument } from './product.schema';
import { IProductRepository } from './product.repository.interface';
import { AbstractMongooseRepository } from '../common/abstract-mongoose.repository';

export class MongooseProductRepository
  extends AbstractMongooseRepository<Product, ProductDocument>
  implements IProductRepository
{
  constructor(productModel: Model<ProductDocument>) {
    super(productModel);
  }
}
