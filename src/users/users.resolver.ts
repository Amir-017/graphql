import { Resolver, Query, Mutation, Args, Int } from '@nestjs/graphql';
import { UsersService } from './users.service.js';
import { User, Users } from './entities/user.entity.js';
import { CreateUserInput } from './dto/create-user.input.js';
import { UpdateUserInput } from './dto/update-user.input.js';

@Resolver(() => User)
export class UsersResolver {
  constructor(private readonly usersService: UsersService) {}

  @Mutation(() => User)
  createUser(@Args('createUserInput') createUserInput: CreateUserInput) {
    return this.usersService.create(createUserInput);
  }
    
  @Query(() => Users, { name: 'Allusers' })
  findAll() {
    return this.usersService.findAll();
  }

  @Query(() => User, { name: 'user' })
  findOne(@Args('name') name: string) {
    return this.usersService.findOne(name);
  }

  @Mutation(() => User)
  updateUser(@Args('name') name: string, @Args('updateUserInput') updateUserInput: UpdateUserInput) {
    return this.usersService.update(name || '', updateUserInput);
  }

  @Mutation(() => User)
  removeUser(@Args('name') name: string) {
    return this.usersService.remove(name);
  }
}
