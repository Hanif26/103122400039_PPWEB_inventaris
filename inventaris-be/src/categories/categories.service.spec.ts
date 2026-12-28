import { Test, TestingModule } from '@nestjs/testing';
import { ConflictException, NotFoundException } from '@nestjs/common';
import { vi } from 'vitest';
import { CategoriesService } from './categories.service.js';
import { PrismaService } from '../prisma/prisma.service.js';

describe('CategoriesService', () => {
  let service: CategoriesService;

  const prismaMock = {
    category: {
      findMany: vi.fn(),
      findUnique: vi.fn(),
      create: vi.fn(),
      update: vi.fn(),
      delete: vi.fn(),
    },
    product: {
      count: vi.fn(),
    },
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      providers: [
        CategoriesService,
        {
          provide: PrismaService,
          useValue: prismaMock,
        },
      ],
    }).compile();

    service = module.get<CategoriesService>(CategoriesService);
  });

  it('should be defined', () => {
    expect(service).toBeDefined();
  });

  describe('findAll', () => {
    it('should return all categories', async () => {
      const categories = [
        { id: '1', name: 'Elektronik' },
        { id: '2', name: 'Peralatan' },
      ];

      prismaMock.category.findMany.mockResolvedValue(categories);

      const result = await service.findAll();

      expect(result).toEqual(categories);
      expect(prismaMock.category.findMany).toHaveBeenCalledWith({
        orderBy: { name: 'asc' },
        include: { _count: { select: { products: true } } },
      });
    });
  });

  describe('findOne', () => {
    it('should return a category by id', async () => {
      const category = { id: '1', name: 'Elektronik' };

      prismaMock.category.findUnique.mockResolvedValue(category);

      const result = await service.findOne('1');

      expect(result).toEqual(category);
    });

    it('should throw NotFoundException when category does not exist', async () => {
      prismaMock.category.findUnique.mockResolvedValue(null);

      await expect(service.findOne('999')).rejects.toThrow(NotFoundException);
    });
  });

  describe('create', () => {
    it('should create a category', async () => {
      const dto = { name: 'Elektronik' };
      const createdCategory = { id: '1', ...dto };

      prismaMock.category.create.mockResolvedValue(createdCategory);

      const result = await service.create(dto);

      expect(result).toEqual(createdCategory);
      expect(prismaMock.category.create).toHaveBeenCalledWith({
        data: dto,
      });
    });
  });

  describe('update', () => {
    it('should update a category', async () => {
      const dto = { name: 'Peralatan' };
      const updatedCategory = { id: '1', name: 'Peralatan' };

      prismaMock.category.update.mockResolvedValue(updatedCategory);

      const result = await service.update('1', dto);

      expect(result).toEqual(updatedCategory);
      expect(prismaMock.category.update).toHaveBeenCalledWith({
        where: { id: '1' },
        data: dto,
      });
    });
  });

  describe('remove', () => {
    it('should delete a category when it is not used by products', async () => {
      prismaMock.product.count.mockResolvedValue(0);
      prismaMock.category.delete.mockResolvedValue({ id: '1' });

      await service.remove('1');

      expect(prismaMock.product.count).toHaveBeenCalledWith({
        where: { categoryId: '1' },
      });

      expect(prismaMock.category.delete).toHaveBeenCalledWith({
        where: { id: '1' },
      });
    });

    it('should throw ConflictException when category is still used', async () => {
      prismaMock.product.count.mockResolvedValue(3);

      await expect(service.remove('1')).rejects.toThrow(ConflictException);

      expect(prismaMock.category.delete).not.toHaveBeenCalled();
    });
  });
});
