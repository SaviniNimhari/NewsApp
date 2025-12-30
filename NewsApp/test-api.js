const axios = require('axios');

const API_KEY = '0e0fc34f3da0451c91d90fa5666d4ec9';

async function testAPI() {
  console.log('🔍 Testing NewsAPI connection...\n');
  
  try {
    const response = await axios.get('https://newsapi.org/v2/top-headlines', {
      params: {
        country: 'us',
        pageSize: 5
      },
      headers: {
        'X-Api-Key': API_KEY
      }
    });
    
    console.log('✅ API Connection Successful!\n');
    console.log(`📰 Found ${response.data.totalResults} articles`);
    console.log('\nFirst 3 headlines:');
    response.data.articles.slice(0, 3).forEach((article, i) => {
      console.log(`${i + 1}. ${article.title}`);
    });
  } catch (error) {
    console.error('❌ API Test Failed:', error.response?.data || error.message);
  }
}

testAPI();
