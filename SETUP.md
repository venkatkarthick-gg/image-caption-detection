# Setup: Python Streamlit Image Analysis App

This project now runs locally as a Python Streamlit application.

## 1. Install dependencies

```bash
cd /Users/venkatkarthickpadmanabhan/practice/image-caption-detection
/opt/homebrew/bin/python3.13 -m pip install -r requirements.txt
```

## 2. Add your Hugging Face API key

Create or update `.env.local` with:

```bash
HUGGINGFACE_API_KEY=your_api_key_here
```

## 3. Run the app

```bash
/opt/homebrew/bin/python3.13 -m streamlit run streamlit_app.py
```

## 4. Open the app

Streamlit will print a local URL in the terminal. Open that URL in your browser.

## Notes

- The app sends images to Hugging Face for YOLOv8 detection and BLIP captioning.
- Keep `.env.local` private.
