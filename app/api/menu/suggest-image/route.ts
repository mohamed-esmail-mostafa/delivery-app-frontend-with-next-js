import { NextRequest, NextResponse } from 'next/server';
import { suggestMealImageUrl } from '@/lib/meal-image-suggester';

export async function GET(request: NextRequest) {
  const query = request.nextUrl.searchParams.get('q')?.trim() ?? '';

  if (!query) {
    return NextResponse.json(
      { success: false, message: 'Query parameter "q" is required' },
      { status: 400 }
    );
  }

  const imageUrl = await suggestMealImageUrl(query);

  return NextResponse.json({
    success: true,
    imageUrl,
  });
}
