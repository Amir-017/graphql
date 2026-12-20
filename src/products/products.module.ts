import { Module } from '@nestjs/common';
import { ProductsService } from './products.service.js';
import { ProductsResolver } from './products.resolver.js';
import { ProductSchema } from './entities/product.entity.js';
import { MongooseModule } from '@nestjs/mongoose';

@Module({
  imports:[MongooseModule.forFeature([{ name: 'Product', schema: ProductSchema }])],
  providers: [ProductsResolver, ProductsService],
})
export class ProductsModule {}
