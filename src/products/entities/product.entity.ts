import { ObjectType, Field, Int, ID } from '@nestjs/graphql';

import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';
import mongoose, { HydratedDocument } from 'mongoose';
import { User } from '../../users/entities/user.entity.js';

export type ProductDocument = HydratedDocument<Product>;
@ObjectType()
@Schema()
export class Product {
  @Field(type => ID)
  @Prop()
  productId: string;

  @Field()
  @Prop({ required: true })
  name: string;
  
  @Field()
  @Prop({type: Number, required: true})
  price: number;

  @Field(Type => User)
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User' })
  userId: string;
}

export const ProductSchema = SchemaFactory.createForClass(Product);
