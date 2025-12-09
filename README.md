# Instagram Downloader 🚀

A modern, funky, and colorful Instagram media downloader built with Next.js 16, TypeScript, and Tailwind CSS.

## ✨ Features

- **Lightning Fast** ⚡ - Download Instagram posts in seconds
- **Safe & Secure** 🛡️ - No login required, your data stays private
- **Multi-Platform** 🌍 - Currently supports Instagram (more platforms coming soon!)
- **Funky UI** 🎨 - Vibrant colors, smooth animations, and modern design
- **Mobile Friendly** 📱 - Works perfectly on all devices

## 🎯 Quick Start

### Prerequisites

- Node.js 18+ installed
- npm or yarn package manager

### Installation

1. Clone the repository
```bash
cd c:\Users\Mohd Umar Siddiqui\Desktop\kholo
```

2. Install dependencies
```bash
npm install
```

3. Set up environment variables
Create a `.env.local` file in the root directory:
```env
RAPIDAPI_KEY=your_rapidapi_key_here
```

To get your RapidAPI key:
1. Go to [RapidAPI](https://rapidapi.com/)
2. Sign up for a free account
3. Search for "Instagram Downloader" API
4. Subscribe to a free plan
5. Copy your API key and add it to `.env.local`

4. Run the development server
```bash
npm run dev
```

5. Open [http://localhost:3001](http://localhost:3001) in your browser

## 🎨 Design Highlights

- **Vibrant Color Palette** - Pink, purple, blue, and yellow gradients
- **Smooth Animations** - Micro-interactions for premium UX
- **Modern Typography** - Using Poppins font family
- **Glassmorphism Effects** - Backdrop blur and transparency
- **Responsive Design** - Mobile-first approach

## 🧪 Test It Out

Try downloading this Instagram post:
```
https://www.instagram.com/p/DRQ017TkpD9/?igsh=bGdqMGI2OWRsNDJr
```

## 📝 Usage

1. Paste an Instagram post URL into the input field
2. Click "Get Video Info" or press Enter
3. Select your preferred quality
4. Check the confirmation box
5. Click "Download" to get your media

## 🛠️ Tech Stack

- **Framework**: Next.js 16 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS 4
- **Animations**: Framer Motion
- **Icons**: Lucide React
- **API**: RapidAPI Instagram Downloader

## 📦 Project Structure

```
kholo/
├── app/
│   ├── api/           # API routes
│   ├── globals.css    # Global styles
│   ├── layout.tsx     # Root layout
│   └── page.tsx       # Home page
├── components/
│   ├── features/      # Feature components
│   ├── layout/        # Layout components
│   └── ui/           # UI components
└── lib/
    ├── services/     # Business logic
    ├── types/        # TypeScript types
    └── utils/        # Utility functions
```

## 🎯 Current Status

✅ Beautiful, funky UI with vibrant colors  
✅ Smooth animations and transitions  
✅ Clean, simplified text (removed excessive legal warnings)  
✅ Modern professional icons  
✅ Instagram download functionality (requires API key)  
✅ Mobile responsive design  

## 🔧 Configuration

The app uses environment variables for configuration. Create `.env.local`:

```env
# Required: RapidAPI Key for Instagram downloads
RAPIDAPI_KEY=your_key_here
```

## 🚀 Deployment

Build for production:
```bash
npm run build
npm start
```

## 📄 License

This project is for educational purposes. Always respect copyright and only download content you own or have permission to use.

## 🤝 Contributing

This is a personal project, but feel free to fork and customize!

---

Made with ❤️ and lots of ✨ funky colors
