import { NextResponse } from 'next/server';
import { newsApiService } from '@/lib/newsApi';

/**
 * GET /api/news/trending
 * Fetch trending/top news articles
 */
export async function GET() {
  try {
    const data = await newsApiService.getTrendingNews();
    return NextResponse.json(data);
  } catch (error) {
    console.error('Trending API Error:', error);
    
    return NextResponse.json(
      { 
        error: error.message || 'Failed to fetch trending news',
        status: 'error'
      },
      { status: error.response?.status || 500 }
    );
  }
}
