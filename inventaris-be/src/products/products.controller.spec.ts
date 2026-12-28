import { Test, TestingModule } from '@nestjs/testing';
import { vi } from 'vitest';
import { ProductsController } from './products.controller.js';
import { ProductsService } from './products.service.js';

describe('ProductsController', () => {
  let controller: ProductsController;

  const productsServiceMock = {
    findAll: vi.fn(),
    findOne: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [ProductsController],
      providers: [
        {
          provide: ProductsService,
          useValue: productsServiceMock,
        },
      ],
    }).compile();

    controller = module.get<ProductsController>(ProductsController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return all products', async () => {
    const products = [{ id: '1', name: 'Produk A' }];
    productsServiceMock.findAll.mockResolvedValue(products);

    await expect(controller.findAll({})).resolves.toEqual(products);
    expect(productsServiceMock.findAll).toHaveBeenCalledWith({});
  });

  it('should return a product by id', async () => {
    const product = { id: '1', name: 'Produk A' };
    productsServiceMock.findOne.mockResolvedValue(product);

    await expect(controller.findOne('1')).resolves.toEqual(product);
    expect(productsServiceMock.findOne).toHaveBeenCalledWith('1');
  });

  it('should create a product', async () => {
    const dto = {
      name: 'Produk Baru',
      sku: 'SKU001',
      price: 10000,
      categoryId: 'category-1',
    };

    const product = { id: '1', ...dto };
    productsServiceMock.create.mockResolvedValue(product);

    await expect(controller.create(dto)).resolves.toEqual(product);
    expect(productsServiceMock.create).toHaveBeenCalledWith(dto);
  });

  it('should update a product', async () => {
    const dto = { name: 'Produk Update' };
    const product = { id: '1', ...dto };
    productsServiceMock.update.mockResolvedValue(product);

    await expect(controller.update('1', dto)).resolves.toEqual(product);
    expect(productsServiceMock.update).toHaveBeenCalledWith('1', dto);
  });

  it('should remove a product', async () => {
    productsServiceMock.remove.mockResolvedValue(undefined);

    await expect(controller.remove('1')).resolves.toBeUndefined();
    expect(productsServiceMock.remove).toHaveBeenCalledWith('1');
  });
});
