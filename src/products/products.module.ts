import { Module } from '@nestjs/common';
import { ProductsService } from './products.service.js';
import { ProductsResolver } from './products.resolver.js';

@Module({
  providers: [ProductsResolver, ProductsService],
})
export class ProductsModule {}
