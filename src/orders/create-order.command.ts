import { ICommand } from '../commands/command.interface';
import { OrderedProduct } from '../products/ordered-product.dto';

export class CreateOrderCommand implements ICommand {
  customerId: string;
  products: OrderedProduct[];
  transactionId: string;
}
