# Image Caption + Object Detection App

A modern web application that analyzes images using AI to detect objects and generate natural language captions.

## 🚀 Quick Start

See [QUICKSTART.md](./QUICKSTART.md) for a 5-minute setup guide.

**TL;DR:**
```bash
npm install
cp .env.local.example .env.local
# Edit .env.local with your Hugging Face API key
npm run dev
```

## 📚 Documentation

- **[QUICKSTART.md](./QUICKSTART.md)** - Get running in 5 minutes ⚡
- **[SETUP.md](./SETUP.md)** - Detailed local setup & features 🛠️
- **[DEPLOYMENT.md](./DEPLOYMENT.md)** - Deploy to Vercel 🌐

## ✨ Features

✅ Drag-and-drop image upload  
✅ Real-time object detection with confidence scores  
✅ AI-powered image captioning  
✅ Processing time display  
✅ Responsive, modern UI  
✅ Production-ready deployment on Vercel  

## 🎯 How It Works

1. **Upload** an image (JPG, PNG, GIF, WebP)
2. **Process** using YOLOv8 (object detection) & BLIP (image captioning)
3. **View** results: detected objects and generated caption

## 🛠️ Tech Stack

- **Frontend**: Next.js 16+, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes (serverless)
- **ML**: YOLOv8 & BLIP via Hugging Face Inference API
- **Deployment**: Vercel

## 📋 Prerequisites

- Node.js 18+
- Free Hugging Face API key (https://huggingface.co/settings/tokens)

## 🚢 Deployment

Deploy to Vercel in one click:

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https%3A%2F%2Fgithub.com%2FYOUR_USERNAME%2Fimage-caption-detection)

Or follow [DEPLOYMENT.md](./DEPLOYMENT.md) for detailed steps.

## 📝 Project Structure

```
.
├── app/
│   ├── page.tsx                 # Main page component
│   ├── layout.tsx               # Root layout
│   └── api/process-image/route.ts  # ML processing API
├── components/
│   ├── UploadForm.tsx           # Image upload component
│   └── ResultsDisplay.tsx       # Results display component
├── QUICKSTART.md                # Quick start guide
├── SETUP.md                     # Setup instructions
└── DEPLOYMENT.md                # Deployment guide
```

## 🔑 Environment Variables

Create `.env.local`:
```
HUGGINGFACE_API_KEY=your_hf_token_here
```

## 📖 Learn More

- [Next.js Docs](https://nextjs.org/docs)
- [Hugging Face Docs](https://huggingface.co/docs)
- [Tailwind CSS Docs](https://tailwindcss.com/docs)

## 📄 License

MIT - Feel free to use this project!

## 🤝 Contributing

Contributions welcome! Feel free to open issues or PRs.

---

**Ready to start?** → [QUICKSTART.md](./QUICKSTART.md)

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
