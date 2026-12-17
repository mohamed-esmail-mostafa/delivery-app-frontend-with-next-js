
import { GoogleGenAI } from "@google/genai";
import { NextRequest, NextResponse } from "next/server";

const ai = new GoogleGenAI({
    apiKey: process.env.GEMINI_API_KEY!,
});





async function generateWithRetry(
    contents: any,
    maxRetries = 3
) {
    for (let attempt = 0; attempt <= maxRetries; attempt++) {
        try {
            return await ai.models.generateContent({
                model: process.env.GEMINI_MODEL!,
                contents,
                config: {
                    responseMimeType: "application/json",
                },
            });
        } catch (error: any) {
            const status = error?.status ?? error?.code;

            const retryable = [408, 429, 500, 502, 503, 504].includes(
                Number(status)
            );

            if (!retryable || attempt === maxRetries) {
                throw error;
            }

            const delay =
                Math.min(1000 * 2 ** attempt, 8000) +
                Math.random() * 500;

            console.log(
                `Gemini retry ${attempt + 1}/${maxRetries} after ${Math.round(delay)}ms`
            );

            await new Promise(resolve =>
                setTimeout(resolve, delay)
            );
        }
    }

    throw new Error("Gemini request failed");
}



export async function POST(request: NextRequest) {
    try {
        const formData = await request.formData();
        const file = formData.get("image");

        if (!(file instanceof File)) {
            return NextResponse.json(
                { message: "Image is required" },
                { status: 400 }
            );
        }

        if (!file.type.startsWith("image/")) {
            return NextResponse.json(
                { message: "Invalid image format" },
                { status: 400 }
            );
        }

        if (file.size > 10 * 1024 * 1024) {
            return NextResponse.json(
                { message: "Image must be less than 10MB" },
                { status: 400 }
            );
        }

        const buffer = Buffer.from(await file.arrayBuffer());

        const base64Image = buffer.toString("base64");

        const response = await generateWithRetry([
            {
                inlineData: {
                    mimeType: file.type,
                    data: base64Image,
                },
            },
            {
                text: `Extract all products and prices.
Return JSON:
{
  "products": [
    {
      "name": "Product Name",
      "price": 100
    }
  ]
}
Do not invent missing prices.`
            }
        ]);


       

        const result = JSON.parse(response.text || "{}");

        if (!Array.isArray(result.products)) {
            throw new Error("Invalid Gemini response");
        }

        const products = result.products.map((product: any) => ({
            name: String(product.name || ""),
            price:
                typeof product.price === "number" &&
                    Number.isFinite(product.price)
                    ? product.price
                    : null,
            imageUrl: null,
            categoryId: null,
        })).filter((product: any) => product.name.trim());

        return NextResponse.json({
            success: true,
            data: products,
        });

    } catch (error:any) {
        console.error("========== GEMINI ERROR ==========");
        console.error("Message:", error?.message);
        console.error("Status:", error?.status);
        console.error("Code:", error?.code);
        console.error("Stack:", error?.stack);
        console.error("===================================");

        return NextResponse.json(
            {
                message: "Failed to extract menu products",
                error: process.env.NODE_ENV === "development"
                    ? error?.message
                    : undefined,
            },
            { status: 500 }
        );
    }
}
