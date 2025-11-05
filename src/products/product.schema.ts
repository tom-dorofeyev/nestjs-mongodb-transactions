import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';

export type ProductDocument = Product & Document;

@Schema()
export class Product {
  @Prop({ default: () => uuidv4() })
  productId: string;

  @Prop({ required: true })
  name: string;

  @Prop()
  description: string;

  @Prop({ default: 0 })
  inStockAmount: number;

  @Prop({ type: [String], default: [] })
  transactions: string[];
}

export const ProductSchema = SchemaFactory.createForClass(Product);
