import {
  Injectable,
  ServiceUnavailableException,
} from '@nestjs/common';
import { GoogleGenAI } from '@google/genai';
import { PrismaService } from '../prisma/prisma.service.js';

@Injectable()
export class ChatbotService {
  constructor(private readonly prisma: PrismaService) {}

  async chat(message: string) {
    const apiKey = process.env.GEMINI_API_KEY;

    if (!apiKey) {
      throw new ServiceUnavailableException(
        'GEMINI_API_KEY belum dikonfigurasi.',
      );
    }

    try {
      const [products, categories] = await Promise.all([
        this.prisma.product.findMany({
          take: 100,
          orderBy: { name: 'asc' },
          include: { category: true },
        }),
        this.prisma.category.findMany({
          orderBy: { name: 'asc' },
          include: { _count: { select: { products: true } } },
        }),
      ]);

      const inventory = {
        products: products.map((p) => ({
          name: p.name,
          sku: p.sku,
          price: p.price,
          stock: p.stock,
          minStock: p.minStock,
          category: p.category.name,
        })),
        categories: categories.map((c) => ({
          name: c.name,
          totalProducts: c._count.products,
        })),
      };

      const ai = new GoogleGenAI({ apiKey });

      const response = await ai.models.generateContent({
        model: 'gemini-3.5-flash-lite',
        contents: `
Kamu adalah asisten aplikasi inventaris.
Jawab menggunakan bahasa Indonesia yang jelas dan sopan.
Gunakan hanya data inventaris berikut.
Jangan mengarang data stok, harga, produk, atau kategori.
Jika data tidak tersedia, katakan dengan jujur.
Jangan mengubah data inventaris.

DATA INVENTARIS:
${JSON.stringify(inventory)}

PERTANYAAN:
${message}
`,
      });

      return {
        success: true,
        reply: response.text?.trim() || 'Maaf, belum ada jawaban.',
      };
    } catch (error) {
      console.error('GEMINI CHATBOT ERROR:', error);
      throw new ServiceUnavailableException(
        'Gemini gagal memproses permintaan. Periksa API Key, kuota, dan konfigurasi model.',
      );
    }
  }
}
