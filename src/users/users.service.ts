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
    return {
      users,  
      "checkRead": "success",
      "status": 200
    }; 
  }

  async findOne(name: string) {
    const user = await this.userModel.findOne({ name }).exec();
    return user;
  }
  async update(name: string, updateUserInput: UpdateUserInput) {
    const user = await this.userModel.findOneAndUpdate({ name }, updateUserInput, { new: true }).exec();
    return user;
  }

  async remove(name: string) {
    const user = await this.userModel.findOneAndDelete({ name }).exec();
    return user;
  }
}
    