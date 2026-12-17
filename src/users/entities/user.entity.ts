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



@Schema()
@ObjectType()
export class Users {
  @Field( type => [User])
  @Prop({ type: [User], required: true })
  users: User[];

    @Field()
  @Prop({ required: true })
  checkRead: string;

    @Field(type => Int)
  @Prop({ required: true })
  status: number;
}
export const UserSchema = SchemaFactory.createForClass(User);
