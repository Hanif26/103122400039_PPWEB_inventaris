import { Test, TestingModule } from '@nestjs/testing';
import { INestApplication, ValidationPipe } from '@nestjs/common';
import request from 'supertest';
import { App } from 'supertest/types.js';

import { AppModule } from '../src/app.module.js';
import { HttpExceptionFilter } from '../src/common/filters/http-exception.filter.js';

describe('Inventaris API (e2e)', () => {
  let app: INestApplication<App>;

  let categoryId: string;
  let productId: string;

  const uniqueCode = Date.now().toString();

  const categoryName = `Kategori E2E ${uniqueCode}`;
  const updatedCategoryName = `Kategori E2E Updated ${uniqueCode}`;

  const productSku = `SKU-E2E-${uniqueCode}`;

  beforeAll(async () => {
    const moduleFixture: TestingModule = await Test.createTestingModule({
      imports: [AppModule],
    }).compile();

    app = moduleFixture.createNestApplication();

    app.useGlobalPipes(
      new ValidationPipe({
        whitelist: true,
        forbidNonWhitelisted: true,
        transform: true,
      }),
    );

    app.useGlobalFilters(new HttpExceptionFilter());

    await app.init();
  });

  afterAll(async () => {
    await app.close();
  });

  describe('Categories', () => {
    it('POST /categories - berhasil membuat kategori', async () => {
      const response = await request(app.getHttpServer())
        .post('/categories')
        .send({ name: categoryName })
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body.name).toBe(categoryName);

      categoryId = response.body.id;
    });

    it('GET /categories - menampilkan daftar kategori', async () => {
      const response = await request(app.getHttpServer())
        .get('/categories')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(
        response.body.some((category: { id: string }) => category.id === categoryId),
      ).toBe(true);
    });

    it('GET /categories/:id - menampilkan detail kategori', async () => {
      const response = await request(app.getHttpServer())
        .get(`/categories/${categoryId}`)
        .expect(200);

      expect(response.body.id).toBe(categoryId);
      expect(response.body.name).toBe(categoryName);
    });

    it('PATCH /categories/:id - berhasil mengubah kategori', async () => {
      const response = await request(app.getHttpServer())
        .patch(`/categories/${categoryId}`)
        .send({ name: updatedCategoryName })
        .expect(200);

      expect(response.body.name).toBe(updatedCategoryName);
    });

    it('GET /categories/:id - kategori tidak ditemukan', async () => {
      await request(app.getHttpServer())
        .get('/categories/00000000-0000-4000-8000-000000000000')
        .expect(404);
    });

    it('POST /categories - menolak data tidak valid', async () => {
      await request(app.getHttpServer())
        .post('/categories')
        .send({ name: '' })
        .expect(400);
    });
  });

  describe('Products', () => {
    it('POST /products - berhasil membuat produk', async () => {
      const response = await request(app.getHttpServer())
        .post('/products')
        .send({
          name: `Produk E2E ${uniqueCode}`,
          sku: productSku,
          description: 'Produk untuk pengujian E2E',
          price: 15000,
          stock: 10,
          minStock: 5,
          categoryId,
        })
        .expect(201);

      expect(response.body).toHaveProperty('id');
      expect(response.body.name).toBe(`Produk E2E ${uniqueCode}`);
      expect(response.body.sku).toBe(productSku);
      expect(response.body.categoryId).toBe(categoryId);

      productId = response.body.id;
    });

    it('GET /products - menampilkan daftar produk', async () => {
      const response = await request(app.getHttpServer())
        .get('/products')
        .expect(200);

      expect(Array.isArray(response.body)).toBe(true);
      expect(
        response.body.some((product: { id: string }) => product.id === productId),
      ).toBe(true);
    });

    it('GET /products/:id - menampilkan detail produk', async () => {
      const response = await request(app.getHttpServer())
        .get(`/products/${productId}`)
        .expect(200);

      expect(response.body.id).toBe(productId);
      expect(response.body.sku).toBe(productSku);
    });

    it('PATCH /products/:id - berhasil mengubah produk', async () => {
      const response = await request(app.getHttpServer())
        .patch(`/products/${productId}`)
        .send({
          name: `Produk E2E Updated ${uniqueCode}`,
          price: 20000,
        })
        .expect(200);

      expect(response.body.name).toBe(`Produk E2E Updated ${uniqueCode}`);
      expect(response.body.price).toBe(20000);
    });

    it('GET /products/:id - produk tidak ditemukan', async () => {
      await request(app.getHttpServer())
        .get('/products/00000000-0000-4000-8000-000000000000')
        .expect(404);
    });

    it('POST /products - menolak data tidak valid', async () => {
      await request(app.getHttpServer())
        .post('/products')
        .send({
          name: '',
          sku: '',
          price: -100,
          categoryId: 'bukan-uuid',
        })
        .expect(400);
    });

    it('DELETE /products/:id - berhasil menghapus produk', async () => {
      await request(app.getHttpServer())
        .delete(`/products/${productId}`)
        .expect(204);
    });
  });

  describe('Category deletion', () => {
    it('DELETE /categories/:id - berhasil menghapus kategori', async () => {
      await request(app.getHttpServer())
        .delete(`/categories/${categoryId}`)
        .expect(204);
    });
  });
});
