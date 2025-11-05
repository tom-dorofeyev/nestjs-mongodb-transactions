import { ICommand } from '../commands/command.interface';
import { CommandOperator } from '../commands/command-operator.enum';
import { Product } from './product.schema';

export class UpdateProductQuantityCommand implements ICommand {
  product: Product;
  operator: CommandOperator;
  value: number;
}
