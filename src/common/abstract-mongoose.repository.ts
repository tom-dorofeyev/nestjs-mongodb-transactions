import { Model, Document, FilterQuery, UpdateQuery } from 'mongoose';

export abstract class AbstractMongooseRepository<
  T,
  TDocument extends Document,
> {
  protected constructor(protected readonly model: Model<TDocument>) {}

  async create(data: Partial<T>): Promise<T> {
    const document = new this.model(data);
    await document.save();
    return document as unknown as T;
  }

  async findOne(query: FilterQuery<TDocument>): Promise<T | null> {
    return this.model.findOne(query) as unknown as Promise<T | null>;
  }

  async findAll(): Promise<T[]> {
    return this.model.find().exec() as unknown as Promise<T[]>;
  }

  async findOneAndUpdate(
    query: FilterQuery<TDocument>,
    update: UpdateQuery<TDocument>,
  ): Promise<void> {
    await this.model.findOneAndUpdate(query, update);
  }

  async findByIdAndUpdate(
    id: string,
    update: UpdateQuery<TDocument>,
  ): Promise<void> {
    await this.model.findOneAndUpdate({ id }, update);
  }

  async deleteOne(query: FilterQuery<TDocument>): Promise<void> {
    await this.model.deleteOne(query);
  }

  async deleteMany(query: FilterQuery<TDocument>): Promise<void> {
    await this.model.deleteMany(query);
  }

  async insertMany(documents: Partial<T>[]): Promise<void> {
    await this.model.insertMany(documents);
  }
}
