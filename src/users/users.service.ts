import { Injectable, NotFoundException } from '@nestjs/common';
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
  console.log(createdUser);
    return {
      id: createdUser?._id.toString(),
      name: createdUser?.name,
      email: createdUser?.email,
      age: createdUser?.age,
    };
  }

  async findAll() {
    const users = await this.userModel.find();
    const newUsers =  users.map((user)=>({
      id: user?._id.toString(),
      name: user?.name,
      email: user?.email,
      age: user?.age,
    }));
    console.log(newUsers);
    return {
      users: newUsers,  
      "checkRead": "success",
      "status": 200
    }; 
  }

  async findOne(id: string) {
    const user = await this.userModel.findOne({ _id: id }).exec();
    if(!user) throw new NotFoundException(`User with id ${id} not found`);
    return {
      id: user?._id.toString(),
      name: user?.name,
      email: user?.email,
      age: user?.age,
      
    };
  }
  async update(id: string, updateUserInput: UpdateUserInput) {
    const user = await this.userModel.findOneAndUpdate({ _id: id }, updateUserInput, { new: true }).exec();
    return {
      id: user?._id.toString(),
      name: user?.name,
      email: user?.email,
      age: user?.age,
    };
  }

  async remove(id: string) {
    const user = await this.userModel.findOneAndDelete({ _id: id }).exec();
    return {
      id: user?._id.toString(),
      name: user?.name,
      email: user?.email,
      age: user?.age,
    };
  }
}
    