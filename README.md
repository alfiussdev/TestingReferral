# 🎁 GiftHub - AI-Powered Gift Recommendations Platform

A modern, bilingual (English/Spanish) gift recommendations platform with affiliate link tracking, AI-powered gift finder, and comprehensive admin dashboard.

## ✨ Features

### Public Features
- 🌐 **Bilingual Support**: Full English and Spanish translations
- 🎯 **Product Catalog**: Browse gift ideas with categories and filters
- 🔍 **Advanced Search**: Find gifts by keywords
- 🤖 **AI Gift Finder**: Get personalized recommendations using Claude AI
- 📱 **Responsive Design**: Mobile-friendly interface
- 🔗 **Affiliate Links**: Support for Amazon and other affiliate programs
- 📊 **Click Tracking**: Automatic tracking of affiliate link clicks

### Admin Features
- 🔐 **Secure Authentication**: Username/password login system
- 📦 **Product Management**: Easy-to-use interface for adding/editing products
- 🗂️ **Category Management**: Create categories and subcategories
- 📈 **Analytics Dashboard**: Track clicks, views, and performance
- ⚙️ **Settings**: Configure Claude AI API key
- 💰 **Revenue Tracking**: Monitor affiliate link performance

## 🚀 Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **Database**: SQLite with better-sqlite3
- **Internationalization**: next-intl
- **AI**: Claude API (Anthropic)
- **Authentication**: JWT with jose
- **Image Optimization**: Next.js Image component

## 📋 Prerequisites

- Node.js 18+
- npm or yarn
- Claude API key (get it from [console.anthropic.com](https://console.anthropic.com))

## 🛠️ Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd TestingReferral
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Configure environment variables**

   Update `.env` file with your configuration:
   ```env
   # Environment
   NODE_ENV="development"

   # Database
   DATABASE_URL="file:./dev.db"

   # Base URL (update for production)
   NEXT_PUBLIC_BASE_URL="http://localhost:3000"

   # Admin credentials (CHANGE THESE!)
   ADMIN_USERNAME="admin"
   ADMIN_PASSWORD="changeme123"

   # Session secret (generate a random string)
   SESSION_SECRET="your-super-secret-session-key-change-this"

   # Claude API Key (can be configured via admin panel)
   CLAUDE_API_KEY=""
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**

   Navigate to `http://localhost:3000/en` or `http://localhost:3000/es`

## 🔧 Configuration

### Admin Panel Setup

1. Navigate to `http://localhost:3000/admin/login`
2. Login with credentials from `.env` (default: admin/changeme123)
3. **IMPORTANT**: Change your admin credentials immediately!
4. Go to Settings and configure your Claude API key

### Adding Your First Product

1. Go to **Products** in the admin panel
2. Click **+ Add Product**
3. Fill in the form:
   - **Titles**: English and Spanish product names
   - **Descriptions**: Detailed descriptions in both languages
   - **Image URL**: Direct link to product image
   - **Affiliate Link**: Your affiliate URL (Amazon, etc.)
   - **Price**: Optional product price
   - **Categories**: Select relevant categories

### Creating Categories

1. Go to **Categories** in the admin panel
2. Click **+ Add Category**
3. Create top-level categories first (e.g., "Electronics", "Fashion")
4. Then create subcategories by selecting a parent category

## 📁 Project Structure

```
├── app/
│   ├── [locale]/              # Internationalized public pages
│   │   ├── page.tsx           # Home page
│   │   ├── product/[id]/      # Product detail pages
│   │   ├── gift-finder/       # AI gift finder
│   │   └── categories/        # Category listing
│   ├── admin/                 # Admin panel
│   │   ├── login/             # Admin login
│   │   ├── dashboard/         # Analytics dashboard
│   │   ├── products/          # Product management
│   │   ├── categories/        # Category management
│   │   └── settings/          # Settings
│   ├── api/                   # API routes
│   │   ├── auth/              # Authentication
│   │   ├── products/          # Product CRUD
│   │   ├── categories/        # Category CRUD
│   │   ├── clicks/            # Click tracking
│   │   ├── settings/          # Settings management
│   │   └── ai-recommendations/# AI recommendations
│   ├── globals.css            # Global styles
│   ├── layout.tsx             # Root layout
│   └── sitemap.ts             # Dynamic sitemap
├── components/                # React components
├── lib/                       # Utilities and models
│   ├── db.ts                  # Database initialization
│   ├── models.ts              # Database models
│   ├── auth.ts                # Authentication utilities
│   └── claude.ts              # Claude AI integration
├── messages/                  # Translations
│   ├── en.json                # English translations
│   └── es.json                # Spanish translations
├── public/                    # Static files
├── .env                       # Environment variables
├── i18n.ts                    # i18n configuration
├── middleware.ts              # Next.js middleware
└── next.config.ts             # Next.js configuration
```

## 🌐 Deployment

### Deploying to Vercel

1. **Push your code to GitHub**

2. **Connect to Vercel**
   - Go to [vercel.com](https://vercel.com)
   - Import your repository
   - Configure environment variables

3. **Set Environment Variables**
   ```
   NODE_ENV=production
   NEXT_PUBLIC_BASE_URL=https://yourdomain.com
   ADMIN_USERNAME=your-username
   ADMIN_PASSWORD=your-secure-password
   SESSION_SECRET=generate-random-string-here
   ```

4. **Deploy**

   Vercel will automatically build and deploy your app.

### Important Notes for Production

- ⚠️ Change default admin credentials
- 🔐 Use a strong, random SESSION_SECRET
- 🌐 Update NEXT_PUBLIC_BASE_URL to your domain
- 🔑 Configure Claude API key via admin panel
- 📊 Consider upgrading to PostgreSQL for better performance

## 🔒 Security

- Passwords are hashed using bcrypt
- JWT sessions with httpOnly cookies
- API key stored securely, never exposed to client
- Protected admin routes with authentication middleware
- CSRF protection through same-site cookies

## 📊 Analytics & Tracking

The platform automatically tracks:
- Affiliate link clicks
- Click timestamps
- User agents
- Basic analytics in admin dashboard

## 🤖 AI Gift Finder

The AI Gift Finder uses Claude AI to provide personalized recommendations based on:
- Recipient information
- Occasion
- Budget
- Interests
- Age range
- Relationship

Users receive 3-5 tailored gift suggestions with explanations.

## 🎨 Customization

### Branding
- Update logo and name in `components/Navigation.tsx`
- Modify color scheme in `tailwind.config.js`
- Update meta descriptions in `messages/en.json` and `messages/es.json`

### Adding More Languages
1. Add locale to `i18n.ts`
2. Create translation file in `messages/`
3. Update middleware.ts

## 🐛 Troubleshooting

### Database Issues
- Delete `data.db` file and restart the app to reset database
- Check file permissions in production

### API Key Issues
- Verify Claude API key is valid
- Check API key format (should start with `sk-ant-`)
- Ensure API key has sufficient credits

### Image Loading Issues
- Verify image URLs are accessible
- Check Next.js image configuration in `next.config.ts`
- Ensure HTTPS URLs for external images

## 📝 License

This project is open source and available under the [MIT License](LICENSE).

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For support, please open an issue in the GitHub repository.

---

Built with ❤️ using Next.js, TypeScript, and Claude AI
