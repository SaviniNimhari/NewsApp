import axios from 'axios';

const OPENROUTER_API_URL = 'https://openrouter.ai/api/v1/chat/completions';

class AIService {
  constructor() {
    this.apiKey = process.env.OPENROUTER_API_KEY;
  }

  async summarizeArticle(articleContent) {
    try {
      const response = await axios.post(
        '/api/ai/summarize',
        { content: articleContent },
        {
          headers: {
            'Content-Type': 'application/json',
          },
        }
      );
      return response.data;
    } catch (error) {
      console.error('Summarization error:', error);
      throw new Error('Failed to summarize article');
    }
  }

  async analyzeSentiment(text) {
    try {
      const response = await axios.post('/api/ai/sentiment', { text });
      return response.data;
    } catch (error) {
      console.error('Sentiment analysis error:', error);
      throw new Error('Failed to analyze sentiment');
    }
  }

  async chatWithArticle(article, question) {
    try {
      const response = await axios.post('/api/ai/chat', {
        article,
        question,
      });
      return response.data;
    } catch (error) {
      console.error('Chat error:', error);
      throw new Error('Failed to get response');
    }
  }

  async generateKeyPoints(content) {
    try {
      const response = await axios.post('/api/ai/keypoints', { content });
      return response.data;
    } catch (error) {
      console.error('Key points error:', error);
      throw new Error('Failed to generate key points');
    }
  }

  async translateArticle(content, targetLanguage) {
    try {
      const response = await axios.post('/api/ai/translate', {
        content,
        targetLanguage,
      });
      return response.data;
    } catch (error) {
      console.error('Translation error:', error);
      throw new Error('Failed to translate article');
    }
  }

  async getRelatedTopics(article) {
    try {
      const response = await axios.post('/api/ai/related', { article });
      return response.data;
    } catch (error) {
      console.error('Related topics error:', error);
      throw new Error('Failed to get related topics');
    }
  }
}

export const aiService = new AIService();
