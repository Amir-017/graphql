import { InputType, Int, Field, ID } from '@nestjs/graphql';
import { Prop } from '@nestjs/mongoose';
import { IsEmpty, IsNumber, IsString, Max, Min } from 'class-validator';
import mongoose from 'mongoose';

@InputType()
export class CreateProductInput {

  @Field()
  @Prop({ required: true })
  @IsString({ message: 'Name must be a string' })
 @IsEmpty({ message: 'Name must not be empty' })
  name: string;


   @Field(Type => Number)
  @Prop({type: Number, required: true})
  price: number;

  @Field()
  @Prop({ type: mongoose.Schema.Types.ObjectId, ref: 'User' })
  userId: string;
}

