import { NextResponse } from 'next/server';
import { newsApiService } from '@/lib/newsApi';

/**
 * GET /api/news
 * Proxy endpoint for NewsAPI requests
 * Protects API key and handles rate limiting
 */
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    
    // Extract query parameters
    const q = searchParams.get('q');
    const category = searchParams.get('category') || 'general';
    const sortBy = searchParams.get('sortBy') || 'publishedAt';
    const language = searchParams.get('language') || 'en';
    const from = searchParams.get('from');
    const to = searchParams.get('to');
    const page = searchParams.get('page') || '1';
    const pageSize = searchParams.get('pageSize') || '20';
    const sources = searchParams.get('sources');
    const country = searchParams.get('country') || 'us';

    let data;

    // Use /everything endpoint if:
    // - Has keyword search
    // - Non-English language
    // - Date filtering (from/to dates)
    // /everything has better filtering support than /top-headlines
    const useEverything = (q && q.trim() !== '') || (language && language !== 'en') || from || to;

    if (useEverything) {
      const params = {
        q: q && q.trim() !== '' ? q.trim() : 'news OR politics OR technology OR sports OR business', // Generic query
        sortBy,
        language,
        page: parseInt(page),
        pageSize: parseInt(pageSize),
      };

      if (from) params.from = from;
      if (to) params.to = to;
      if (sources) params.sources = sources;

      data = await newsApiService.searchArticles(params);
    } 
    // For English top headlines without date filters, use /top-headlines endpoint
    else {
      const params = {
        page: parseInt(page),
        pageSize: parseInt(pageSize),
        country: country,
      };

      // Add category if specified and not general
      if (category && category !== 'general') {
        params.category = category;
      }

      // Add sources if specified
      if (sources) {
        params.sources = sources;
      }

      data = await newsApiService.getTopHeadlines(params);
    }

    return NextResponse.json(data);
  } catch (error) {
    console.error('API Route Error:', error);
    
    return NextResponse.json(
      { 
        error: error.message || 'Failed to fetch news',
        status: 'error'
      },
      { status: error.response?.status || 500 }
    );
  }
}
