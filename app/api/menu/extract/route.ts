import { GoogleGenAI } from '@google/genai';
import { NextRequest, NextResponse } from 'next/server';
import { suggestMealImagesBatch } from '@/lib/meal-image-suggester';

const ai = new GoogleGenAI({
  apiKey: process.env.GEMINI_API_KEY!,
});

async function generateWithRetry(contents: unknown, maxRetries = 3) {
  for (let attempt = 0; attempt <= maxRetries; attempt++) {
    try {
      return await ai.models.generateContent({
        model: process.env.GEMINI_MODEL!,
        contents: contents as never,
        config: {
          responseMimeType: 'application/json',
        },
      });
    } catch (error: unknown) {
      const errObj = error as { status?: number; code?: number };
      const status = errObj?.status ?? errObj?.code;
      const retryable = [408, 429, 500, 502, 503, 504].includes(Number(status));

      if (!retryable || attempt === maxRetries) {
        throw error;
      }

      const delay = Math.min(1000 * 2 ** attempt, 8000) + Math.random() * 500;
      await new Promise((resolve) => setTimeout(resolve, delay));
    }
  }

  throw new Error('Gemini request failed');
}

interface RawExtractedVariant {
  value?: unknown;
  price?: unknown;
}

interface RawExtractedProduct {
  name?: unknown;
  imageQuery?: unknown;
  price?: unknown;
  variants?: unknown;
}

export async function POST(request: NextRequest) {
  try {
    const formData = await request.formData();
    const file = formData.get('image');

    if (!(file instanceof File)) {
      return NextResponse.json({ message: 'Image is required' }, { status: 400 });
    }

    if (!file.type.startsWith('image/')) {
      return NextResponse.json({ message: 'Invalid image format' }, { status: 400 });
    }

    if (file.size > 10 * 1024 * 1024) {
      return NextResponse.json({ message: 'Image must be less than 10MB' }, { status: 400 });
    }

    const buffer = Buffer.from(await file.arrayBuffer());
    const base64Image = buffer.toString('base64');

    const response = await generateWithRetry([
      {
        inlineData: {
          mimeType: file.type,
          data: base64Image,
        },
      },
      {
        text: `Extract all food/drink products and prices from this menu image.
Return JSON strictly matching this schema:
{
  "products": [
    {
      "name": "Product Name in original language",
      "imageQuery": "short English dish name for photo search (e.g. cheese burger, margherita pizza)",
      "price": 100,
      "variants": []
    },
    {
      "name": "Pizza Margherita",
      "imageQuery": "margherita pizza",
      "price": null,
      "variants": [
        { "value": "Small", "price": 100 },
        { "value": "Medium", "price": 140 },
        { "value": "Large", "price": 180 }
      ]
    }
  ]
}

Rules:
- If an item has ONLY ONE price (even if a size/unit is mentioned), treat it as a simple single-price item: set "price" to that numeric value and "variants" to [].
- ONLY if an item has 2 or more different prices for sizes, weights, or options (e.g. S/M/L, 1/2 kg / 1 kg, Regular/Large), set "price" to null and put every option and its numeric price inside "variants" as { "value": "...", "price": number }.
- Do not invent missing prices. If no price exists, set "price" to null and "variants" to [].
- Always provide a clean English "imageQuery" describing the meal.`,
      },
    ]);

    const result = JSON.parse(response.text || '{}') as { products?: RawExtractedProduct[] };

    if (!Array.isArray(result.products)) {
      throw new Error('Invalid Gemini response');
    }

    const cleaned = result.products
      .map((product) => {
        const name = String(product.name ?? '').trim();
        const imageQuery = String(product.imageQuery ?? name).trim();

        const variants = Array.isArray(product.variants)
          ? (product.variants as RawExtractedVariant[])
              .map((v) => {
                const value = String(v?.value ?? '').trim();
                const priceNum = Number(v?.price);
                if (!value || v?.price === null || v?.price === undefined || Number.isNaN(priceNum)) {
                  return null;
                }
                return { value, price: priceNum };
              })
              .filter((v): v is { value: string; price: number } => v !== null)
          : [];

        const hasMultipleVariants = variants.length > 1;
        const singlePrice = hasMultipleVariants
          ? null
          : variants.length === 1
            ? variants[0].price
            : typeof product.price === 'number' && Number.isFinite(product.price)
              ? product.price
              : null;

        return {
          name,
          imageQuery,
          price: singlePrice,
          variants: hasMultipleVariants ? variants : [],
        };
      })
      .filter((product) => product.name.length > 0);

    const imageMap = await suggestMealImagesBatch(cleaned.map((p) => p.imageQuery || p.name));

    const products = cleaned.map((product) => ({
      name: product.name,
      price: product.price,
      variants: product.variants,
      imageUrl: imageMap.get(product.imageQuery || product.name) ?? null,
      imageQuery: product.imageQuery,
      categoryId: null,
    }));

    return NextResponse.json({
      success: true,
      data: products,
    });
  } catch (error: unknown) {
    const err = error as { message?: string; status?: number; code?: number };
    console.error('========== GEMINI ERROR ==========', err?.message);

    return NextResponse.json(
      {
        message: 'Failed to extract menu products',
        error: process.env.NODE_ENV === 'development' ? err?.message : undefined,
      },
      { status: 500 }
    );
  }
}
