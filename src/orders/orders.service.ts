import { Inject } from '@nestjs/common';
import { NotFoundException, BadRequestException } from '../common/exceptions';
import { ICommand } from '../commands/command.interface';
import { CommandOperator } from '../commands/command-operator.enum';
import { OrderedProduct } from '../products/ordered-product.dto';
import { UpdateProductQuantityCommand } from '../products/update-product-quantity.command';
import {
  ITransactionsService,
  TRANSACTIONS_SERVICE,
} from '../transactions/transactions.service.interface';
import { CreateOrderCommand } from './create-order.command';
import { CreateOrderDto, OrderProductDto } from './create-order.dto';
import { IProductRepository, PRODUCT_REPOSITORY } from '../products/product.repository.interface';
import { IOrdersService } from './orders.service.interface';

export class OrdersService implements IOrdersService {
  constructor(
    @Inject(TRANSACTIONS_SERVICE)
    private readonly transactionsService: ITransactionsService,
    @Inject(PRODUCT_REPOSITORY)
    private readonly productRepository: IProductRepository,
  ) {}

  async placeOrder(createOrderDto: CreateOrderDto): Promise<void> {
    const orderedProducts = await this.prepareOrderedProducts(
      createOrderDto.products,
    );
    await this.createOrder(createOrderDto.customerId, orderedProducts);
  }

  private async prepareOrderedProducts(
    products: OrderProductDto[],
  ): Promise<OrderedProduct[]> {
    const orderedProducts: OrderedProduct[] = [];

    for (const productDto of products) {
      const orderedProduct = await this.processProductForOrder(productDto);
      orderedProducts.push(orderedProduct);
    }

    return orderedProducts;
  }

  private async processProductForOrder(productDto: {
    productId: string;
    quantity: number;
  }): Promise<OrderedProduct> {
    if (productDto.quantity <= 0) {
      throw new BadRequestException(
        `Quantity for product ${productDto.productId} must be greater than 0`,
      );
    }

    const product = await this.productRepository.findOne({
      id: productDto.productId,
    });

    if (!product) {
      throw new NotFoundException(
        `Product with id ${productDto.productId} not found`,
      );
    }

    if (product.inStockAmount < productDto.quantity) {
      throw new BadRequestException(
        `Insufficient stock for product ${product.name}. Available: ${product.inStockAmount}, Requested: ${productDto.quantity}`,
      );
    }

    return new OrderedProduct(product, productDto.quantity);
  }

  async createOrder(
    customerId: string,
    productsAndAmounts: OrderedProduct[],
  ): Promise<void> {
    const createOrderTransactionCommands: ICommand[] = [];

    const createOrderCommand = new CreateOrderCommand();
    createOrderCommand.customerId = customerId;
    createOrderCommand.products = productsAndAmounts;

    createOrderTransactionCommands.push(createOrderCommand);

    for (const productAndAmount of productsAndAmounts) {
      const updateCommand = new UpdateProductQuantityCommand();
      updateCommand.product = productAndAmount.product;
      updateCommand.operator = CommandOperator.Add;
      updateCommand.value = -productAndAmount.quantity;
      createOrderTransactionCommands.push(updateCommand);
    }

    const createOrderTransaction =
      await this.transactionsService.initTransaction(
        createOrderTransactionCommands,
      );

    try {
      await this.transactionsService.commitTransaction(createOrderTransaction);
    } catch (error) {
      await this.transactionsService.rollBackTransaction(
        createOrderTransaction,
      );
      throw error;
    }
  }
}
