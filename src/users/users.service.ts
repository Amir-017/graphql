import { Injectable } from '@nestjs/common';
import { CreateUserInput } from './dto/create-user.input.js';
import { UpdateUserInput } from './dto/update-user.input.js';
import { InjectModel } from '@nestjs/mongoose';
import { Model } from 'mongoose';
import { User } from './entities/user.entity.js';

@Injectable()
export class UsersService {
  constructor(@InjectModel(User.name) private readonly userModel: Model<User>) {}
  async create(createUserInput: CreateUserInput) {
  const createdUser = await this.userModel.create(createUserInput);
    return createdUser;
  }

  async findAll() {
    const users = await this.userModel.find();
    return users; 
  }

  async findOne(id: number) {
    const user = await this.userModel.findById(id).exec();
    return user;
  }
  async update(id: number, updateUserInput: UpdateUserInput) {
    const user = await this.userModel.findByIdAndUpdate(id, updateUserInput, { new: true }).exec();
    return user;
  }

  async remove(id: number) {
    const user = await this.userModel.findByIdAndDelete(id).exec();
    return user;
  }
}
