import { Injectable, NotFoundException } from '@nestjs/common';
import { InjectModel } from '@nestjs/mongoose';
import { isValidObjectId, Model } from 'mongoose';
import { CreateProductInput } from './dto/create-product.input.js';
import { UpdateProductInput } from './dto/update-product.input.js';
import { Product } from './entities/product.entity.js';

@Injectable()
export class ProductsService {
  constructor(@InjectModel('Product') private readonly productModel: Model<Product>) { }

  async create(createProductInput: CreateProductInput) {
    this.validateObjectId(createProductInput.userId, 'User ID');
    const createdProduct = await (await this.productModel.create(createProductInput)).populate('userId');
    return this.toResponse(createdProduct);
  }
  async findAll() {
    const products = await this.productModel.find().populate('userId').exec();
    return products.map((product) => this.toResponse(product));
  }

  async findOne(id: string) {
    this.validateObjectId(id, 'Product ID');
    const product = await this.productModel.findById(id).populate('userId').exec();
    if (!product) throw new NotFoundException(`Product with ID ${id} not found`);
    return this.toResponse(product);
  }

  async update(id: string, updateProductInput: UpdateProductInput) {
    this.validateObjectId(id, 'Product ID');

    if (updateProductInput.userId) {
      this.validateObjectId(updateProductInput.userId, 'User ID');
    }

    
    const product = await this.productModel
      .findByIdAndUpdate(id, updateProductInput, { new: true, runValidators: true })
      .populate('userId')
      .exec();

    if (!product) throw new NotFoundException(`Product with ID ${id} not found`);
    return this.toResponse(product);
  }

  async remove(id: string) {
    this.validateObjectId(id, 'Product ID');
    const product = await this.productModel.findByIdAndDelete(id).populate('userId').exec();
    if (!product) throw new NotFoundException(`Product with ID ${id} not found`);
    return this.toResponse(product);
  }

  async removeAll() {    
    // const products = await this.productModel.find().exec();
    // if (products.length === 0) {
    //   throw new NotFoundException('No products found to delete');
    // }
    // await this.productModel.deleteMany().exec();
    // return products.map((product) => this.toResponse(product));
    const products = await this.productModel.deleteMany().exec();
    return products
  }

  private validateObjectId(id: string, fieldName: string) {
    if (!isValidObjectId(id)) {
      throw new NotFoundException(`${fieldName} must be a valid MongoDB ID`);
    }
  }

  private toResponse(product: any) {
    return {
      productId: product?._id,
      name: product.name,
      price: product.price,
      userId: product.userId ? {
        id: product.userId._id,
        name: product.userId.name,
        email: product.userId.email,
        age: product.userId.age,
      } : null,
    };
  }
}
