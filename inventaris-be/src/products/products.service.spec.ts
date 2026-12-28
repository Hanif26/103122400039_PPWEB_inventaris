import { Test, TestingModule } from '@nestjs/testing';
import { NotFoundException } from '@nestjs/common';
import { vi } from 'vitest';
import { ProductsService } from './products.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

describe('ProductsService', () => {
  let service: ProductsService;

  const prismaMock = {
    $queryRaw: vi.fn(),
    product: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    },
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        ProductsService,
        {
          provide: PrismaService,
          useValue: prismaMock,
        },
      ],
    }).compile();

    service = module.get<ProductsService>(ProductsService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return all products', async () => {
      const products = [
        { id: '1', name: 'Produk A', stock: 10, minStock: 5 },
        { id: '2', name: 'Produk B', stock: 20, minStock: 5 },
      ];

      prismaMock.product.findMany.mockResolvedValue(products);

      const result = await service.findAll({});

      expect(result).toEqual(products);
      expect(prismaMock.product.findMany).toHaveBeenCalled();
    });

    it('should filter products with low stock', async () => {
      const products = [
        { id: '1', name: 'Produk A', stock: 3, minStock: 5 },
        { id: '2', name: 'Produk B', stock: 10, minStock: 5 },
      ];

      prismaMock.$queryRaw.mockResolvedValue([{ id: '1' }]);
      prismaMock.product.findMany.mockResolvedValue([products[0]]);

      const result = await service.findAll({ lowStock: true });

      expect(result).toEqual([products[0]]);
      expect(prismaMock.$queryRaw).toHaveBeenCalled();
      expect(prismaMock.product.findMany).toHaveBeenCalledWith({
        where: {
          id: { in: ['1'] },
          categoryId: undefined,
          name: undefined,
        },
        include: { category: true },
        orderBy: { createdAt: 'desc' },
      });
    });

    it('should return an empty array when no products exist', async () => {
      prismaMock.product.findMany.mockResolvedValue([]);

      const result = await service.findAll({});

      expect(result).toEqual([]);
    });
  });

  describe('findOne', () => {
    it('should return a product by id', async () => {
      const product = { id: '1', name: 'Produk A' };

      prismaMock.product.findUnique.mockResolvedValue(product);

      const result = await service.findOne('1');

      expect(result).toEqual(product);
      expect(prismaMock.product.findUnique).toHaveBeenCalledWith({
        where: { id: '1' },
        include: { category: true },
      });
    });

    it('should throw NotFoundException when product does not exist', async () => {
      prismaMock.product.findUnique.mockResolvedValue(null);

      await expect(service.findOne('999')).rejects.toThrow(NotFoundException);
    });
  });

  describe('create', () => {
    it('should create a product', async () => {
      const dto = {
        name: 'Produk Baru',
        sku: 'SKU001',
        price: 10000,
        categoryId: 'category-1',
      };

      const createdProduct = { id: '1', ...dto };

      prismaMock.product.create.mockResolvedValue(createdProduct);

      const result = await service.create(dto);

      expect(result).toEqual(createdProduct);
      expect(prismaMock.product.create).toHaveBeenCalledWith({
        data: dto,
        include: { category: true },
      });
    });
  });

  describe('update', () => {
    it('should update a product', async () => {
      const dto = { name: 'Produk Diperbarui' };
      const updatedProduct = { id: '1', name: 'Produk Diperbarui' };

      prismaMock.product.update.mockResolvedValue(updatedProduct);

      const result = await service.update('1', dto);

      expect(result).toEqual(updatedProduct);
      expect(prismaMock.product.update).toHaveBeenCalledWith({
        where: { id: '1' },
        data: dto,
        include: { category: true },
      });
    });
  });

  describe('remove', () => {
    it('should delete a product', async () => {
      prismaMock.product.delete.mockResolvedValue({ id: '1' });

      await service.remove('1');

      expect(prismaMock.product.delete).toHaveBeenCalledWith({
        where: { id: '1' },
      });
    });
  });
});
