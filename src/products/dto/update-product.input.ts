import { CreateProductInput } from './create-product.input.js';
import { InputType, Field, ID, PartialType } from '@nestjs/graphql';

@InputType()
export class UpdateProductInput extends PartialType(CreateProductInput, InputType) {
  @Field(() => ID)
  id: string;
}
