# AI Fake News Detector

A production-ready full-stack web application that uses AI to detect fake news, misinformation, and bias in news articles.

## 🚀 Features

- **AI-Powered Analysis**: Uses OpenAI GPT-4 to analyze news articles for authenticity
- **Comprehensive Metrics**: 
  - Classification (Reliable/Misleading/Fake)
  - Misinformation probability (0-100%)
  - Confidence scores
  - Manipulative language detection
  - Logical fallacy identification
  - Bias analysis
- **Analytics Dashboard**: Track analysis statistics and model performance
- **Rate Limiting**: Built-in protection against API abuse
- **MongoDB Integration**: Persistent storage of all analyses
- **Modern UI**: Clean, responsive interface with color-coded results

## 🛠️ Tech Stack

- **Frontend**: Next.js 14 (App Router), React, TypeScript
- **Backend**: Next.js API Routes
- **Database**: MongoDB with Mongoose
- **AI**: OpenAI GPT-4 API
- **Charts**: Chart.js with react-chartjs-2
- **Styling**: Custom CSS with responsive design

## 📋 Prerequisites

- Node.js 18+ installed
- MongoDB instance (local or MongoDB Atlas)
- OpenAI API key

## 🔧 Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd "AI fake NEWS detector"
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Set up environment variables**
   
   Create a `.env.local` file in the root directory:
   ```env
   MONGODB_URI=mongodb://localhost:27017/fake-news-detector
   # Or use MongoDB Atlas:
   # MONGODB_URI=mongodb+srv://username:password@cluster.mongodb.net/fake-news-detector

   OPENAI_API_KEY=sk-your-openai-api-key-here
   
   NEXT_PUBLIC_APP_URL=http://localhost:3000
   ```

4. **Run the development server**
   ```bash
   npm run dev
   ```

5. **Open your browser**
   
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📁 Project Structure

```
AI fake NEWS detector/
├── src/
│   ├── app/
│   │   ├── api/
│   │   │   └── analyze/
│   │   │       └── route.ts          # Analysis API endpoint
│   │   ├── dashboard/
│   │   │   └── page.tsx              # Dashboard page
│   │   ├── layout.tsx                # Root layout
│   │   ├── page.tsx                  # Homepage
│   │   └── globals.css               # Global styles
│   ├── components/
│   │   ├── AnalysisForm.tsx          # Article input form
│   │   ├── ResultsDisplay.tsx        # Analysis results display
│   │   └── DashboardCharts.tsx       # Analytics charts
│   ├── lib/
│   │   ├── mongodb.ts                # Database connection
│   │   ├── openai.ts                 # OpenAI service
│   │   ├── validators.ts             # Input validation
│   │   └── rateLimit.ts              # Rate limiting
│   ├── models/
│   │   └── Analysis.ts               # MongoDB schema
│   └── types/
│       └── index.ts                  # TypeScript types
├── package.json
├── tsconfig.json
├── next.config.js
└── README.md
```

## 🎯 Usage

### Analyzing an Article

1. Go to the homepage
2. Paste a news article (50-10,000 characters)
3. Click "Analyze Article"
4. View the comprehensive analysis results

### Viewing Analytics

1. Navigate to the Dashboard page
2. View statistics including:
   - Total analyses count
   - Classification breakdown
   - Performance metrics (Accuracy, Precision, Recall, F1)
   - Visual charts and confusion matrix

## 🔒 Security Features

- **Input Validation**: Maximum 10,000 character limit
- **Input Sanitization**: XSS protection
- **Rate Limiting**: 10 requests per minute per IP
- **Environment Variables**: Sensitive data stored securely

## 🌐 Azure Deployment

### Prerequisites
- Azure account
- Azure App Service

### Deployment Steps

1. **Build the application**
   ```bash
   npm run build
   ```

2. **Configure Azure App Service**
   - Create a new Web App (Node.js runtime)
   - Set environment variables in Configuration:
     - `MONGODB_URI`
     - `OPENAI_API_KEY`
     - `NEXT_PUBLIC_APP_URL`

3. **Deploy using Git, VS Code, or Azure CLI**
   
   Using Azure CLI:
   ```bash
   az webapp up --name your-app-name --resource-group your-resource-group
   ```

4. **Set startup command** (in Azure Portal):
   ```
   node .next/standalone/server.js
   ```

### Alternative Deployment Options

- **Vercel**: Optimized for Next.js (use `vercel.json` config)
- **Docker**: Create a Dockerfile for containerized deployment
- **Other Cloud Providers**: AWS, Google Cloud, DigitalOcean

## 🧪 API Endpoints

### POST `/api/analyze`
Analyze a news article

**Request Body:**
```json
{
  "articleText": "Your news article text here..."
}
```

**Response:**
```json
{
  "success": true,
  "data": {
    "classification": "Reliable",
    "misinformation_probability": 15,
    "confidence": 87,
    "summary": "...",
    "key_claims": [...],
    "manipulative_language_detected": [...],
    "logical_fallacies": [...],
    "bias_analysis": "...",
    "explanation": "...",
    "ui_verdict": "..."
  }
}
```

### GET `/api/analyze`
Get analytics statistics

**Response:**
```json
{
  "success": true,
  "data": {
    "totalAnalyses": 42,
    "reliableCount": 20,
    "misleadingCount": 12,
    "fakeCount": 10,
    "averageProbability": 45.5,
    "accuracy": 85.2,
    "precision": 87.3,
    "recall": 84.1,
    "f1Score": 85.7,
    "confusionMatrix": {...}
  }
}
```

## 🎨 Color Coding

- 🟢 **Green**: Reliable (0-33% misinformation probability)
- 🟡 **Yellow**: Misleading (34-66% misinformation probability)
- 🔴 **Red**: Fake (67-100% misinformation probability)

## 📝 License

This project is licensed under the MIT License.

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📧 Support

For issues or questions, please open an issue in the repository.

## 🙏 Acknowledgments

- OpenAI for GPT-4 API
- MongoDB for database solutions
- Next.js team for the amazing framework
- Chart.js for data visualization

---

Built with ❤️ using Next.js, TypeScript, and OpenAI
