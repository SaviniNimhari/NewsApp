# 📰 NewsFlow - Modern News Aggregation Platform

A beautiful, feature-rich news application built with Next.js 14, powered by NewsAPI. Stay informed with real-time news from 80,000+ sources worldwide.

![NewsFlow Banner](https://via.placeholder.com/1200x400/6366f1/ffffff?text=NewsFlow+-+Modern+News+Platform)

## ✨ Features

### Core Features
- 🔍 **Advanced Search** - Powerful search with debounced input and real-time suggestions
- 📊 **Smart Filtering** - Filter by category, date range, language, country, and sort options
- 📱 **Responsive Design** - Seamless experience across all devices (mobile, tablet, desktop)
- 🌓 **Dark/Light Mode** - Eye-friendly themes with smooth transitions
- ⚡ **Real-time Updates** - Fresh news from 80,000+ sources worldwide
- 🎯 **SEO Optimized** - Meta tags and Open Graph support for better discoverability

### User Experience Features
- ❤️ **Favorites System** - Save and manage your favorite articles (local storage)
- 🔥 **Trending News** - Real-time trending stories sidebar
- 📑 **Category Navigation** - Quick access to Technology, Business, Sports, Health, Science, Entertainment
- 🔗 **Shareable URLs** - All searches and filters are URL-synced for easy sharing
- ♾️ **Pagination** - Smooth navigation through thousands of articles
- 🎨 **Beautiful Animations** - Smooth transitions powered by Framer Motion
- 🔔 **Toast Notifications** - User-friendly feedback with Sonner
- 🎴 **Article Cards** - Rich preview cards with images, descriptions, and metadata

## 🛠️ Tech Stack

### Frontend
- **Framework**: [Next.js 14](https://nextjs.org/) (App Router)
- **Language**: JavaScript (ES6+)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/) - Utility-first CSS framework
- **Animations**: [Framer Motion](https://www.framer.com/motion/) - Production-ready animation library
- **HTTP Client**: [Axios](https://axios-http.com/) - Promise-based HTTP client
- **Icons**: [Lucide React](https://lucide.dev/) - Beautiful & consistent icons
- **Date Handling**: [date-fns](https://date-fns.org/) - Modern date utility library
- **Theme Management**: [next-themes](https://github.com/pacocoursey/next-themes) - Perfect dark mode
- **Notifications**: [Sonner](https://sonner.emilkowal.ski/) - Elegant toast notifications

### Backend
- **API Routes**: Next.js API Routes (serverless functions)
- **News Data**: [NewsAPI.org](https://newsapi.org/) - 80,000+ news sources

### Development
- **Linting**: ESLint with Next.js config
- **Styling**: PostCSS + Autoprefixer
- **Config**: jsconfig.json for path aliases

## 📋 Prerequisites

Before you begin, ensure you have the following installed:
- **Node.js** 18.0 or higher ([Download](https://nodejs.org/))
- **npm** (comes with Node.js) or **yarn**
- **NewsAPI Key** - Free tier available at [newsapi.org](https://newsapi.org/register)

## 🚀 Quick Start

### 1. Clone the Repository
```bash
git clone https://github.com/yourusername/newsflow.git
cd NewsApp
```

### 2. Install Dependencies
```bash
npm install
# or
yarn install
```

Or run the installation script:
- **Windows**: Double-click `install.bat`
- **Mac/Linux**: Run `bash install.sh`

### 3. Setup Environment Variables
Create a `.env.local` file in the root directory:
```env
NEXT_PUBLIC_NEWS_API_KEY=your_newsapi_key_here
```

**Get your API key**: https://newsapi.org/register

### 4. Run Development Server
```bash
npm run dev
# or
yarn dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser to see the app.

### 5. Build for Production
```bash
npm run build
npm start
# or
yarn build
yarn start
```

## 📁 Project Structure

```
NewsApp/
├── app/                          # Next.js 14 App Router
│   ├── api/                      # API Routes (Backend)
│   │   └── news/                 # News API endpoints
│   │       ├── route.js         # Main news fetch endpoint
│   │       └── trending/        # Trending news endpoint
│   ├── layout.jsx               # Root layout with providers
│   ├── page.jsx                 # Home page component
│   └── globals.css              # Global styles
│
├── components/                   # React Components
│   ├── Layout/                  # Layout components
│   │   └── Navbar.jsx
│   ├── ui/                      # UI components
│   │   └── button.jsx
│   ├── ActiveFilters.jsx        # Active filter chips
│   ├── AdvancedSearchForm.jsx   # Advanced search modal
│   ├── ArticleDetailModal.jsx   # Article detail view
│   ├── EmptyState.jsx           # No results state
│   ├── FavoritesModal.jsx       # Saved articles modal
│   ├── Filters.jsx              # Filter controls
│   ├── Footer.jsx               # Footer component
│   ├── Navbar.jsx               # Navigation bar
│   ├── NavbarClient.jsx         # Client-side navbar logic
│   ├── NewsCard.jsx             # Article card component
│   ├── NewsGrid.jsx             # Grid layout for articles
│   ├── Pagination.jsx           # Pagination controls
│   ├── Providers.jsx            # Context providers
│   ├── SearchBar.jsx            # Search input with debounce
│   ├── SkeletonCard.jsx         # Loading skeleton
│   ├── ThemeToggle.jsx          # Dark/Light mode toggle
│   └── TrendingNews.jsx         # Trending news sidebar
│
├── lib/                          # Utility Libraries
│   ├── newsApi.js               # NewsAPI wrapper
│   ├── types.js                 # Type definitions
│   └── utils.js                 # Helper functions
│
├── public/                       # Static Assets
│   └── assets/                  # Images, logos, etc.
│
├── .env.local                    # Environment variables (not in repo)
├── next.config.js               # Next.js configuration
├── tailwind.config.js           # Tailwind CSS configuration
├── postcss.config.js            # PostCSS configuration
├── jsconfig.json                # JavaScript/Path configuration
├── package.json                 # Dependencies and scripts
└── README.md                    # This file
```

## 🎯 Key Features Explained

### Search & Filtering
- **Real-time Search**: Debounced search input for optimal performance
- **Advanced Filters**: 
  - Categories: General, Business, Technology, Sports, Health, Science, Entertainment
  - Countries: US, GB, CA, AU, IN, and more
  - Languages: English, Spanish, French, German, etc.
  - Sort By: Relevance, Popularity, Latest
  - Date Range: Custom from/to date selection
- **URL Synchronization**: All filters are reflected in the URL for easy sharing

### Favorites System
- Save unlimited articles to your favorites
- Stored in browser's local storage
- Persist across sessions
- Easy management with dedicated favorites modal

### Theme Support
- Automatic dark/light mode detection
- Manual toggle available
- Smooth transitions
- Persisted user preference

## 🚀 Available Scripts

In the project directory, you can run:

```bash
# Development
npm run dev          # Start development server at http://localhost:3000

# Production
npm run build        # Build optimized production bundle
npm start            # Start production server

# Code Quality
npm run lint         # Run ESLint to check code quality
```

## 🔧 Configuration

### Next.js Configuration (`next.config.js`)
```javascript
/** @type {import('next').NextConfig} */
const nextConfig = {
  images: {
    domains: ['newsapi.org', 'via.placeholder.com'],
    remotePatterns: [
      {
        protocol: 'https',
        hostname: '**',
      },
    ],
  },
}

module.exports = nextConfig
```

### Tailwind Configuration
Custom colors, animations, and theme extensions are configured in `tailwind.config.js`.

### Path Aliases
The project uses path aliases for cleaner imports:
```javascript
import { Component } from '@/components/Component'
import { utils } from '@/lib/utils'
```

## 🌐 API Endpoints

### News API Routes
- `GET /api/news` - Fetch news articles with filters
- `GET /api/news/trending` - Get trending news

## 📱 Responsive Breakpoints

The app is fully responsive with the following breakpoints:
- **Mobile**: < 640px
- **Tablet**: 640px - 1024px
- **Desktop**: > 1024px

## 🎨 Design System

### Colors
- **Primary**: Purple/Indigo (`#6366f1`)
- **Dark Mode**: Slate gray tones
- **Light Mode**: White with subtle grays

### Typography
- **Font**: System fonts for optimal performance
- **Sizes**: Tailwind's default scale

### Components
- Cards with hover effects
- Smooth animations
- Accessible focus states
- Semantic HTML

## 🔒 Environment Variables

Required environment variables:

```env
NEXT_PUBLIC_NEWS_API_KEY=your_newsapi_key_here
```

**Important Notes:**
- `NEXT_PUBLIC_` prefix makes the variable available in the browser
- Never commit `.env.local` to version control
- Get NewsAPI key: https://newsapi.org/register

## 🐛 Troubleshooting

### Common Issues

**1. API Key Issues**
```
Error: Missing API key
```
- Ensure `.env.local` exists in the root directory
- Check that the variable name is exactly `NEXT_PUBLIC_NEWS_API_KEY`
- Restart the development server after adding/changing environment variables

**2. Build Errors**
```
Error: Cannot find module '@/components/...'
```
- Run `npm install` to ensure all dependencies are installed
- Check that `jsconfig.json` exists with proper path aliases

**3. No Articles Loading**
- Verify your NewsAPI key is valid and active
- Check your API quota (free tier has limits)
- Open browser console for detailed error messages

**4. Image Loading Issues**
- Some news sources may have broken image URLs
- The app includes fallback placeholder images
- Check `next.config.js` for allowed image domains

## 🚀 Deployment

### Deploy on Vercel (Recommended)

1. Push your code to GitHub
2. Visit [vercel.com](https://vercel.com/)
3. Import your repository
4. Add environment variable in Vercel dashboard:
   - `NEXT_PUBLIC_NEWS_API_KEY`
5. Deploy!

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new)

### Deploy on Other Platforms

The app can be deployed on any platform that supports Next.js:
- **Netlify**: Full Next.js support
- **AWS Amplify**: Serverless deployment
- **Digital Ocean**: App Platform
- **Railway**: Container deployment

## 📊 Performance

- **Lighthouse Score**: 90+ across all metrics
- **First Contentful Paint**: < 1.5s
- **Time to Interactive**: < 3s
- **Optimized Images**: Next.js Image component
- **Code Splitting**: Automatic with Next.js
- **Lazy Loading**: Components loaded on demand

## 🤝 Contributing

Contributions are welcome! Here's how you can help:

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/AmazingFeature
   ```
3. **Commit your changes**
   ```bash
   git commit -m 'Add some AmazingFeature'
   ```
4. **Push to the branch**
   ```bash
   git push origin feature/AmazingFeature
   ```
5. **Open a Pull Request**

## 📝 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🙏 Acknowledgments

- **NewsAPI** - For providing comprehensive news data
- **Next.js Team** - For the amazing framework
- **Vercel** - For hosting and deployment
- **Tailwind CSS** - For the utility-first CSS framework
- **Framer Motion** - For beautiful animations
- **Lucide Icons** - For the icon library

## 📧 Contact & Support

- **Issues**: [GitHub Issues](https://github.com/yourusername/newsflow/issues)
- **Discussions**: [GitHub Discussions](https://github.com/yourusername/newsflow/discussions)
- **Email**: your.email@example.com

## 🔗 Links

- **Live Demo**: [https://newsflow-demo.vercel.app](https://newsflow-demo.vercel.app)
- **Documentation**: [https://newsflow-docs.vercel.app](https://newsflow-docs.vercel.app)
- **API Reference**: [NewsAPI Docs](https://newsapi.org/docs)

---

<div align="center">

**Built with ❤️ by Savini Nimhari**

⭐ Star this repo if you find it helpful!

</div>

