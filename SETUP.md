# Image Caption + Object Detection App

A Next.js web application that analyzes images to detect objects and generate captions using YOLOv8 and BLIP models through Hugging Face's Inference API.

## Features

- 📷 **Image Upload**: Drag-and-drop or click to upload images
- 🎯 **Object Detection**: Uses YOLOv8 to detect objects in images with confidence scores
- 📝 **Image Captioning**: Generates natural language descriptions using BLIP
- ⚡ **Real-time Processing**: Fast analysis with processing time display
- 🎨 **Clean UI**: Modern, responsive interface with Tailwind CSS

## Tech Stack

- **Frontend**: Next.js 16+, React, TypeScript, Tailwind CSS
- **Backend**: Next.js API Routes (serverless)
- **ML Models**:
  - Object Detection: YOLOv8 / DETR (via Hugging Face)
  - Image Captioning: BLIP (via Hugging Face)
- **Deployment**: Vercel

## Prerequisites

- Node.js 18+ and npm/yarn
- Hugging Face API key (free)

## Setup Instructions

### 1. Get Hugging Face API Key

1. Visit [Hugging Face](https://huggingface.co/settings/tokens)
2. Sign up or log in (free account)
3. Click "New token"
4. Give it a name (e.g., "Image Analysis App")
5. Select "Read" access
6. Copy the token

### 2. Local Development

1. Clone or navigate to the project directory:
```bash
cd image-caption-detection
```

2. Install dependencies:
```bash
npm install
```

3. Create `.env.local` file and add your Hugging Face API key:
```bash
cp .env.local.example .env.local
# Edit .env.local and replace YOUR_API_KEY
HUGGINGFACE_API_KEY=your_hf_api_key_here
```

4. Start the development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000) in your browser

### 3. Test the App

1. Upload an image (supports JPG, PNG, GIF, WebP, max 5MB)
2. Click "Analyze Image"
3. View results:
   - Detected objects with confidence scores
   - Generated caption
   - Processing time

## Project Structure

```
.
├── app/
│   ├── page.tsx              # Main page
│   ├── layout.tsx            # Root layout
│   └── api/
│       └── process-image/
│           └── route.ts      # Image processing API
├── components/
│   ├── UploadForm.tsx        # Image upload component
│   └── ResultsDisplay.tsx    # Results display component
├── .env.local.example        # Environment variables template
├── .env.local                # Environment variables (not in git)
└── tailwind.config.ts        # Tailwind CSS config
```

## Deployment to Vercel

### Option 1: Using Vercel CLI

```bash
# Install Vercel CLI
npm install -g vercel

# Deploy
vercel
```

### Option 2: GitHub Integration (Recommended)

1. Push code to GitHub:
```bash
git init
git add .
git commit -m "Initial commit"
git remote add origin <your-github-repo>
git push -u origin main
```

2. Go to [Vercel Dashboard](https://vercel.com)
3. Click "Add New..." → "Project"
4. Select your GitHub repository
5. In "Environment Variables", add:
   - **Name**: `HUGGINGFACE_API_KEY`
   - **Value**: Your Hugging Face API key
6. Click "Deploy"

### Deployment Steps

1. Ensure `.env.local` is in `.gitignore` (it should be by default)
2. Commit your code without `.env.local`
3. Deploy via Vercel - it will ask for environment variables
4. Set `HUGGINGFACE_API_KEY` in Vercel dashboard
5. Redeploy

## Important Notes

- **API Rate Limits**: Free Hugging Face tier has rate limits. For production, consider:
  - Upgrading Hugging Face account (paid tier)
  - Hosting models yourself
  - Using alternative services

- **Cold Starts**: First request may be slower on Vercel due to serverless cold starts
- **File Size**: Maximum 5MB image size for uploads
- **Processing Time**: Varies based on:
  - Image size
  - Model load time (free tier)
  - Network latency

## Troubleshooting

### "HUGGINGFACE_API_KEY is not configured"
- Make sure `.env.local` exists with your API key
- Restart the dev server after creating `.env.local`
- For Vercel deployment, add it in project settings

### Models loading slowly
- This is normal on first request (model download)
- Subsequent requests are faster (cached)
- Free tier may have longer waits

### File upload errors
- Check file is a valid image
- Ensure file size < 5MB
- Try a different image format

## API Reference

### POST /api/process-image

Processes an image and returns detection results and caption.

**Request:**
```
FormData {
  image: File
}
```

**Response:**
```json
{
  "caption": "A dog playing in a park",
  "objects": [
    {
      "label": "dog",
      "score": 0.95,
      "box": {
        "xmin": 100,
        "ymin": 200,
        "xmax": 300,
        "ymax": 400
      }
    }
  ],
  "imageUrl": "data:image/jpeg;base64,..."
}
```

## Future Enhancements

- [ ] Bounding box visualization on images
- [ ] Image history/gallery
- [ ] Batch processing
- [ ] Custom model fine-tuning
- [ ] Advanced filtering/search
- [ ] User authentication
- [ ] Database storage for results

## License

MIT

## Support

For issues or questions:
1. Check the troubleshooting section
2. Review Hugging Face docs: https://huggingface.co/docs
3. Check Next.js docs: https://nextjs.org/docs
