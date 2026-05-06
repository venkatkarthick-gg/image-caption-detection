# Image Caption + Object Detection App

A local Python app with a Streamlit front end for image captioning and object detection.

## 🚀 Run Locally

1. Install dependencies:
```bash
cd /Users/venkatkarthickpadmanabhan/practice/image-caption-detection
/opt/homebrew/bin/python3.13 -m pip install -r requirements.txt
```

2. Add your Hugging Face API key to `.env.local`:
```bash
HUGGINGFACE_API_KEY=your_api_key_here
```

3. Start the Streamlit app:
```bash
/opt/homebrew/bin/python3.13 -m streamlit run streamlit_app.py
```

4. Open the local URL shown in the terminal.

## 📌 What this app does

- Uploads an image from your computer
- Runs YOLOv8 object detection on the image
- Generates an image caption using BLIP
- Displays detected objects, confidence scores, and caption

## 📁 Important Files

```
.
├── streamlit_app.py        # Streamlit frontend and Hugging Face integration
├── requirements.txt       # Python dependencies
├── .env.local             # Local Hugging Face API key
├── .env.local.example     # Example env file template
└── README.md              # Project overview and run instructions
```

## 🔌 Requirements

- Python 3.13+
- A Hugging Face API key
- Internet access for Hugging Face inference

## 🔑 Environment variable

Add this to `.env.local`:

```bash
HUGGINGFACE_API_KEY=your_api_key_here
```

## 🧠 Models used

- Object detection: `hustvl/yolov8n`
- Image captioning: `Salesforce/blip-image-captioning-base`

## 📌 Notes

- This is a local Streamlit app
- No Next.js or Vercel deployment is required
- If the app cannot connect, verify your API key and network

## 🚀 Start the app

```bash
/opt/homebrew/bin/python3.13 -m streamlit run streamlit_app.py
```

## ❗ Troubleshooting

- If `HUGGINGFACE_API_KEY` is missing, add it to `.env.local`
- If an image is too large, use a smaller file
- If the model request fails, try again after a moment
