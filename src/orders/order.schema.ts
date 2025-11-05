import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';
import { OrderedProduct } from '../products/ordered-product.dto';
import { OrderStatus } from './order-status.enum';

export type OrderDocument = Order & Document;

@Schema()
export class Order {
  @Prop({ default: () => uuidv4() })
  orderId: string;

  @Prop({ required: true })
  customerId: string;

  @Prop({ type: Array, required: true })
  productsAndQuantity: OrderedProduct[];

  @Prop({ type: [String], default: [] })
  transactions: string[];

  @Prop({ enum: OrderStatus, default: OrderStatus.Pending })
  status: OrderStatus;
}

export const OrderSchema = SchemaFactory.createForClass(Order);
