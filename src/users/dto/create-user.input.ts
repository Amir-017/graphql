import { InputType, Int, Field } from '@nestjs/graphql';
import { IsEmail, IsString, Max, Min } from 'class-validator';

@InputType()
export class CreateUserInput {
 @Field({nullable: true})
 @IsString({ message: 'Name must be a string' })
  name: string;

  @Field()
 @IsEmail({},{ message: 'Email must be a string' })
  email: string;
  
    @Field(type => Int)
    @Min(0, { message: 'Age must be a positive number' })
    @Max(120, { message: 'Age must be less than or equal to 120' })
  age: number;
}
