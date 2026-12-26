import { Test, TestingModule } from '@nestjs/testing';
import { getModelToken } from '@nestjs/mongoose';
import { vi } from 'vitest';
import { ProductsService } from './products.service.js';

describe('ProductsService', () => {
  let service: ProductsService;
  let productModel: { create: ReturnType<typeof vi.fn> };

  beforeEach(async () => {
    productModel = { create: vi.fn() };
    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductsService,
        { provide: getModelToken('Product'), useValue: productModel },
      ],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  it('creates and populates the user relation using the user field', async () => {
    const input = {
      name: 'Keyboard',
      price: 49.99,
      user: '507f1f77bcf86cd799439011',
    };
    const populate = vi.fn().mockResolvedValue({
      _id: 'product-id',
      name: input.name,
      price: input.price,
      user: {
        _id: 'user-id',
        name: 'Ada',
        email: 'ada@example.com',
        age: 36,
      },
    });
    productModel.create.mockResolvedValue({ populate });

    const result = await service.create(input);

    expect(productModel.create).toHaveBeenCalledWith(input);
    expect(populate).toHaveBeenCalledWith('user');
    expect(result).toEqual({
      productId: 'product-id',
      name: 'Keyboard',
      price: 49.99,
      user: {
        id: 'user-id',
        name: 'Ada',
        email: 'ada@example.com',
        age: 36,
      },
    });
  });
});
