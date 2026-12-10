import { ObjectType, Field, Int, } from '@nestjs/graphql';
import { Prop, Schema, SchemaFactory } from '@nestjs/mongoose';


@Schema()
@ObjectType()
export class User {
  @Field()
  @Prop({ required: true })
  name: string;

    @Field()
  @Prop({ required: true })
  email: string;

    @Field(type => Int)
  @Prop({ required: true })
  age: number;
}

export const UserSchema = SchemaFactory.createForClass(User);


// # mutation{
// #   createUser(createUserInput:{name:"amir",email:"amir@test.com",age:23}){
// #     name,
// #     email,
// #     age
// #   }
//  # }