import { Injectable, NotFoundException } from '@nestjs/common';
import { PrismaService } from '../prisma/prisma.service.js';
import { handlePrismaError } from '../common/prisma-error.js';
import { CreateProductDto } from './dto/create-product.dto.js';
import { UpdateProductDto } from './dto/update-product.dto.js';
import { QueryProductDto } from './dto/query-product.dto.js';

@Injectable()
export class ProductsService {
  constructor(private readonly prisma: PrismaService) {}

  async findAll(query: QueryProductDto) {
    let lowStockIds: string[] | undefined;

    if (query.lowStock) {
      const rows = await this.prisma.$queryRaw<{ id: string }[]>`
        SELECT id
        FROM products
        WHERE stock <= "minStock"
      `;

      lowStockIds = rows.map((row) => row.id);

      if (lowStockIds.length === 0) {
        return [];
      }
    }

    const pagination =
      query.page !== undefined || query.limit !== undefined;

    const page = query.page ?? 1;
    const limit = query.limit ?? 20;

    return this.prisma.product.findMany({
      where: {
        id: lowStockIds ? { in: lowStockIds } : undefined,
        categoryId: query.categoryId,
        name: query.search
          ? { contains: query.search, mode: 'insensitive' }
          : undefined,
      },
      include: { category: true },
      orderBy: { createdAt: 'desc' },
      ...(pagination
        ? {
            skip: (page - 1) * limit,
            take: limit,
          }
        : {}),
    });
  }

  async findOne(id: string) {
    const product = await this.prisma.product.findUnique({
      where: { id },
      include: { category: true },
    });

    if (!product) {
      throw new NotFoundException(`Produk dengan id ${id} tidak ditemukan`);
    }

    return product;
  }

  async create(dto: CreateProductDto) {
    try {
      return await this.prisma.product.create({
        data: dto,
        include: { category: true },
      });
    } catch (e) {
      handlePrismaError(e, 'Produk');
    }
  }

  async update(id: string, dto: UpdateProductDto) {
    try {
      return await this.prisma.product.update({
        where: { id },
        data: dto,
        include: { category: true },
      });
    } catch (e) {
      handlePrismaError(e, 'Produk');
    }
  }

  async remove(id: string) {
    try {
      await this.prisma.product.delete({ where: { id } });
    } catch (e) {
      handlePrismaError(e, 'Produk');
    }
  }
}
