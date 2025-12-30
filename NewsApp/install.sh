#!/bin/bash

echo "🚀 Installing NewsFlow dependencies..."

# Install dependencies
npm install

# Create .env.local if it doesn't exist
if [ ! -f .env.local ]; then
    echo "📝 Creating .env.local file..."
    cp .env.local.example .env.local
    echo "⚠️  Please add your NewsAPI key to .env.local"
fi

echo "✅ Installation complete!"
echo ""
echo "Next steps:"
echo "1. Get your API key from https://newsapi.org/"
echo "2. Add it to .env.local: NEXT_PUBLIC_NEWS_API_KEY=your_key_here"
echo "3. Run 'npm run dev' to start the development server"
