import { Product } from './product.schema';

export class OrderedProduct {
  constructor(
    public readonly product: Product,
    public readonly quantity: number,
  ) {}
}
