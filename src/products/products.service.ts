import { Injectable } from '@nestjs/common';
import { CreateProductInput } from './dto/create-product.input.js';
import { UpdateProductInput } from './dto/update-product.input.js';
import { InjectModel } from '@nestjs/mongoose';
import { Product } from './entities/product.entity.js';
import { Model } from 'mongoose';

@Injectable()
export class ProductsService {
  constructor(@InjectModel('Product') private productModel: Model<Product>) {}
   async create(createProductInput: CreateProductInput) {
    const createdProduct = await this.productModel.create(createProductInput);
    return {
      productId: createdProduct?._id.toString(),
      name: createdProduct?.name,
      price: createdProduct?.price,
      userId: createdProduct?.userId,
    };
  } 

 async findAll() {
    const products =await this.productModel.find().populate('userId').exec();
    console.log(products);
    const newProducts = await products.map((product)=>({
      productId: product?._id.toString(),
      name: product?.name,
      price: product?.price,
      userId: product?.userId,
    }));
     
    return newProducts;
  }
  
  

  findOne(id: number) {
    return `This action returns a #${id} product`;
  }

  update(id: number, updateProductInput: UpdateProductInput) {
    return `This action updates a #${id} product`;
  }

  remove(id: number) {
    return `This action removes a #${id} product`;
  }
}
