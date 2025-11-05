import { Prop, Schema } from '@nestjs/mongoose';
import { Schema as MongooseSchema } from 'mongoose';

@Schema()
export class Entity {
  _id: MongooseSchema.Types.ObjectId;
}
