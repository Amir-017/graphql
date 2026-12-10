import { ObjectType, Field, Int, } from '@nestjs/graphql';
import { Schema, SchemaFactory } from '@nestjs/mongoose';


@Schema()
@ObjectType()
export class User {
  @Field()
  name: string;

    @Field()
  email: string;

    @Field(type => Int)
  age: number;
}

export const UserSchema = SchemaFactory.createForClass(User);