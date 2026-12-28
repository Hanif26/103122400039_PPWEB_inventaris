import { Test, TestingModule } from '@nestjs/testing';
import { vi } from 'vitest';
import { CategoriesController } from './categories.controller.js';
import { CategoriesService } from './categories.service.js';

describe('CategoriesController', () => {
  let controller: CategoriesController;

  const categoriesServiceMock = {
    findAll: vi.fn(),
    findOne: vi.fn(),
    create: vi.fn(),
    update: vi.fn(),
    remove: vi.fn(),
  };

  beforeEach(async () => {
    vi.clearAllMocks();

    const module: TestingModule = await Test.createTestingModule({
      controllers: [CategoriesController],
      providers: [
        {
          provide: CategoriesService,
          useValue: categoriesServiceMock,
        },
      ],
    }).compile();

    controller = module.get<CategoriesController>(CategoriesController);
  });

  it('should be defined', () => {
    expect(controller).toBeDefined();
  });

  it('should return all categories', async () => {
    const categories = [{ id: '1', name: 'Elektronik' }];
    categoriesServiceMock.findAll.mockResolvedValue(categories);

    await expect(controller.findAll()).resolves.toEqual(categories);
    expect(categoriesServiceMock.findAll).toHaveBeenCalled();
  });

  it('should return a category by id', async () => {
    const category = { id: '1', name: 'Elektronik' };
    categoriesServiceMock.findOne.mockResolvedValue(category);

    await expect(controller.findOne('1')).resolves.toEqual(category);
    expect(categoriesServiceMock.findOne).toHaveBeenCalledWith('1');
  });

  it('should create a category', async () => {
    const dto = { name: 'Elektronik' };
    const category = { id: '1', ...dto };
    categoriesServiceMock.create.mockResolvedValue(category);

    await expect(controller.create(dto)).resolves.toEqual(category);
    expect(categoriesServiceMock.create).toHaveBeenCalledWith(dto);
  });

  it('should update a category', async () => {
    const dto = { name: 'Peralatan' };
    const category = { id: '1', ...dto };
    categoriesServiceMock.update.mockResolvedValue(category);

    await expect(controller.update('1', dto)).resolves.toEqual(category);
    expect(categoriesServiceMock.update).toHaveBeenCalledWith('1', dto);
  });

  it('should remove a category', async () => {
    categoriesServiceMock.remove.mockResolvedValue(undefined);

    await expect(controller.remove('1')).resolves.toBeUndefined();
    expect(categoriesServiceMock.remove).toHaveBeenCalledWith('1');
  });
});
