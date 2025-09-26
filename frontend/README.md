# Stray Dog Detection System - Frontend

A modern Next.js + TypeScript frontend for the AI-powered Stray Dog Detection System.

## 🚀 Features

- **Modern UI/UX**: Built with Next.js 14, TypeScript, and Tailwind CSS
- **Interactive Components**: Drag & drop image upload, real-time analysis
- **Responsive Design**: Works perfectly on desktop and mobile
- **Real-time Dashboard**: Live statistics and charts
- **Manual Correction**: Fix AI classifications when needed
- **Location Services**: GPS integration for rescue operations

## 🛠️ Tech Stack

- **Framework**: Next.js 14 with App Router
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Headless UI, Lucide React
- **Charts**: Chart.js with React Chart.js 2
- **Forms**: React Hook Form
- **Animations**: Framer Motion
- **HTTP Client**: Axios

## 📦 Installation

1. **Navigate to frontend directory**:
   ```bash
   cd frontend
   ```

2. **Install dependencies**:
   ```bash
   npm install
   # or
   yarn install
   # or
   pnpm install
   ```

3. **Set up environment variables**:
   ```bash
   cp .env.example .env.local
   ```
   
   Edit `.env.local` and set:
   ```
   NEXT_PUBLIC_API_URL=http://localhost:5000
   ```

4. **Start the development server**:
   ```bash
   npm run dev
   # or
   yarn dev
   # or
   pnpm dev
   ```

5. **Open your browser**:
   Navigate to [http://localhost:3000](http://localhost:3000)

## 🏗️ Project Structure

```
frontend/
├── src/
│   ├── app/                    # Next.js App Router
│   │   ├── layout.tsx         # Root layout
│   │   ├── page.tsx           # Home page
│   │   ├── dashboard/         # Dashboard page
│   │   └── globals.css        # Global styles
│   ├── components/            # React components
│   │   ├── ImageUpload.tsx    # Image upload component
│   │   ├── ClassificationResults.tsx
│   │   ├── CorrectionModal.tsx
│   │   ├── HowItWorks.tsx
│   │   └── dashboard/         # Dashboard components
│   ├── lib/                   # Utilities and API client
│   │   ├── api.ts            # API client
│   │   └── utils.ts          # Utility functions
│   └── types/                 # TypeScript type definitions
│       └── index.ts
├── public/                    # Static assets
├── package.json
├── tailwind.config.js
├── tsconfig.json
└── next.config.js
```

## 🎨 UI Components

### ImageUpload
- Drag & drop file upload
- Image preview
- Location detection
- Form validation

### ClassificationResults
- Display AI analysis results
- Manual correction interface
- Action buttons

### Dashboard
- Statistics cards
- Interactive charts
- Recent records table
- Report generation

## 🔧 Development

### Available Scripts

- `npm run dev` - Start development server
- `npm run build` - Build for production
- `npm run start` - Start production server
- `npm run lint` - Run ESLint
- `npm run type-check` - Run TypeScript type checking

### Code Style

- **TypeScript**: Strict mode enabled
- **ESLint**: Next.js recommended config
- **Prettier**: Code formatting
- **Tailwind**: Utility-first CSS

## 🌐 API Integration

The frontend communicates with the Flask backend through:

- **Upload**: `POST /upload` - Upload and analyze images
- **Stats**: `GET /api/stats` - Get dashboard statistics
- **Records**: `GET /api/records` - Get paginated records
- **Reports**: `GET /generate_report` - Generate PDF/CSV reports

## 📱 Responsive Design

- **Mobile First**: Optimized for mobile devices
- **Breakpoints**: sm, md, lg, xl
- **Touch Friendly**: Large touch targets
- **Progressive Enhancement**: Works without JavaScript

## 🎯 Performance

- **Next.js Optimization**: Automatic code splitting
- **Image Optimization**: Next.js Image component
- **Bundle Analysis**: Built-in bundle analyzer
- **Lazy Loading**: Components loaded on demand

## 🚀 Deployment

### Vercel (Recommended)

1. Push to GitHub
2. Connect to Vercel
3. Deploy automatically

### Other Platforms

1. Build the project: `npm run build`
2. Start production server: `npm run start`
3. Deploy the `.next` folder

## 🔗 Backend Integration

Make sure the Flask backend is running on `http://localhost:5000` before starting the frontend.

## 📄 License

MIT License - see LICENSE file for details.
