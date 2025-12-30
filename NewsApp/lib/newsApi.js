import axios from 'axios';

const NEWS_API_BASE_URL = 'https://newsapi.org/v2';
const API_KEY = process.env.NEXT_PUBLIC_NEWS_API_KEY;

/**
 * NewsAPI Service
 * Handles all interactions with NewsAPI
 */
class NewsAPIService {
  constructor() {
    this.client = axios.create({
      baseURL: NEWS_API_BASE_URL,
      headers: {
        'X-Api-Key': API_KEY,
      },
    });
  }

  /**
   * Fetch top headlines by category
   */
  async getTopHeadlines(params = {}) {
    try {
      const response = await this.client.get('/top-headlines', {
        params: {
          pageSize: 20,
          ...params,
        },
      });
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  /**
   * Search all articles
   */
  async searchArticles(params = {}) {
    try {
      const response = await this.client.get('/everything', {
        params: {
          pageSize: 20,
          sortBy: 'publishedAt',
          ...params,
        },
      });
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  /**
   * Get trending news (top headlines without category)
   */
  async getTrendingNews() {
    try {
      const response = await this.client.get('/top-headlines', {
        params: {
          country: 'us',
          pageSize: 10,
        },
      });
      return response.data;
    } catch (error) {
      this.handleError(error);
    }
  }

  /**
   * Error handler
   */
  handleError(error) {
    if (error.response) {
      const status = error.response.status;
      const message = error.response.data?.message || 'Unknown error';
      
      switch (status) {
        case 401:
          throw new Error('Invalid API key. Please check your configuration.');
        case 429:
          throw new Error('Rate limit exceeded. Please try again later.');
        case 500:
          throw new Error('NewsAPI service error. Please try again later.');
        default:
          throw new Error(`API Error: ${message}`);
      }
    } else if (error.request) {
      throw new Error('Network error. Please check your internet connection.');
    } else {
      throw new Error('Failed to fetch news. Please try again.');
    }
  }
}

export const newsApiService = new NewsAPIService();
