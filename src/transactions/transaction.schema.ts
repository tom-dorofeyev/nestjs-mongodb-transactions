import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import { Document } from 'mongoose';
import { v4 as uuidv4 } from 'uuid';
import { ICommand } from '../commands/command.interface';
import { TransactionStatus } from './transaction-status.enum';

export type TransactionDocument = Transaction & Document;

@Schema()
export class Transaction {
  @Prop({ default: () => uuidv4() })
  transactionId: string;

  @Prop({ default: () => new Date() })
  timeStamp: Date;

  @Prop({ enum: TransactionStatus, default: TransactionStatus.Pending })
  status: TransactionStatus;

  @Prop({ type: Array, required: true })
  commands: ICommand[];
}

export const TransactionSchema = SchemaFactory.createForClass(Transaction);
