# Local Run Guide

This project is designed to run locally with Streamlit. No cloud deployment is required.

## Run the app locally

```bash
cd /Users/venkatkarthickpadmanabhan/practice/image-caption-detection
/opt/homebrew/bin/python3.13 -m pip install -r requirements.txt
/opt/homebrew/bin/python3.13 -m streamlit run streamlit_app.py
```

## Environment variables

Add your Hugging Face API key to `.env.local`:

```bash
HUGGINGFACE_API_KEY=your_api_key_here
```

## What happens

- The app uploads an image locally
- It sends the image to Hugging Face inference
- It returns detected objects and a caption

## Troubleshooting

- Ensure `HUGGINGFACE_API_KEY` is set
- Verify internet access
- Use a smaller image if upload fails
