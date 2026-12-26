import { ObjectType, Field, Int, ID } from '@nestjs/graphql';

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { User } from '../../users/entities/user.entity.js';

export type ProductDocument = HydratedDocument<Product>;

@ObjectType()
@Schema()
export class ClearAllProduct{
  @Field(() => [Product])
  @Prop()

  products: Product[];
  @Field()
  @Prop()
  
  checkRead: string;
  @Field()
  @Prop()
  checkDelete: string;
}

@Schema()
@ObjectType()
export class Product {
  @Field(() => ID)
  @Prop()
  productId: string;

  @Field()
  @Prop({ required: true })
  name?: string;

  @Field()
  @Prop({ type: Number, required: true })
  price: number;

  @Field(() => User)
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User' })
  userId: User | string;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
