import base64
import json
import os
from typing import Any, Dict, List, Optional

import requests
import streamlit as st

HF_API_URL = "https://api-inference.huggingface.co/models"
DETECTION_MODEL = "hustvl/yolov8n"
CAPTION_MODEL = "Salesforce/blip-image-captioning-base"


def load_env_local(path: str = ".env.local") -> None:
    if not os.path.exists(path):
        return

    with open(path, "r", encoding="utf-8") as env_file:
        for raw_line in env_file:
            line = raw_line.strip()
            if not line or line.startswith("#"):
                continue
            if "=" not in line:
                continue
            key, value = line.split("=", 1)
            key = key.strip()
            value = value.strip().strip('"').strip("'")
            if key and key not in os.environ:
                os.environ[key] = value


def get_api_key() -> Optional[str]:
    load_env_local()
    return os.environ.get("HUGGINGFACE_API_KEY")


def call_huggingface_api(model_id: str, image_bytes: bytes) -> Any:
    api_key = get_api_key()
    if not api_key:
        raise RuntimeError(
            "Missing HUGGINGFACE_API_KEY. Add it to .env.local or export it in your shell."
        )

    url = f"{HF_API_URL}/{model_id}"
    headers = {
        "Authorization": f"Bearer {api_key}",
        "Content-Type": "application/octet-stream",
    }

    response = requests.post(url, headers=headers, data=image_bytes, timeout=120)
    if response.status_code != 200:
        raise RuntimeError(
            f"Hugging Face API error {response.status_code}: {response.text}"
        )

    return response.json()


def parse_detection_result(raw: Any) -> List[Dict[str, Any]]:
    items: List[Dict[str, Any]] = []

    if isinstance(raw, dict):
        if "predictions" in raw and isinstance(raw["predictions"], list):
            raw = raw["predictions"]
        elif "results" in raw and isinstance(raw["results"], list):
            raw = raw["results"]
        elif "data" in raw and isinstance(raw["data"], list):
            raw = raw["data"]
        else:
            raw = [raw]

    if isinstance(raw, list):
        for item in raw:
            if not isinstance(item, dict):
                continue

            label = item.get("label") or item.get("class") or item.get("name") or "Unknown"
            score = float(item.get("score") or item.get("confidence") or 0)
            box = item.get("box") or item.get("bbox") or item.get("bounding_box")
            parsed_box = None

            if isinstance(box, dict):
                parsed_box = {
                    "xmin": box.get("xmin", box.get("x", 0)),
                    "ymin": box.get("ymin", box.get("y", 0)),
                    "xmax": box.get("xmax", box.get("width", 0) + box.get("x", 0)),
                    "ymax": box.get("ymax", box.get("height", 0) + box.get("y", 0)),
                }
            elif isinstance(box, (list, tuple)) and len(box) == 4:
                parsed_box = {
                    "xmin": box[0],
                    "ymin": box[1],
                    "xmax": box[2],
                    "ymax": box[3],
                }

            items.append({
                "label": label,
                "score": score,
                "box": parsed_box,
            })

    return items


def parse_caption_result(raw: Any) -> str:
    if isinstance(raw, dict):
        return (
            raw.get("generated_text")
            or raw.get("caption")
            or raw.get("text")
            or json.dumps(raw)
        )

    if isinstance(raw, list) and raw:
        first = raw[0]
        if isinstance(first, dict):
            return (
                first.get("generated_text")
                or first.get("caption")
                or first.get("text")
                or json.dumps(first)
            )

    return str(raw)


def format_results(objects: List[Dict[str, Any]]) -> List[Dict[str, Any]]:
    formatted: List[Dict[str, Any]] = []
    for obj in objects:
        formatted.append(
            {
                "Object": obj["label"],
                "Confidence": f"{obj['score'] * 100:.1f}%",
                "Box": obj["box"] or "N/A",
            }
        )
    return formatted


def main() -> None:
    st.set_page_config(
        page_title="Image Caption + Object Detection",
        layout="centered",
        page_icon="📷",
    )

    st.title("Image Caption + Object Detection")
    st.write(
        "Upload an image and the app will detect objects with YOLOv8 and generate a caption using BLIP."
    )

    api_key = get_api_key()
    if not api_key:
        st.error(
            "Unable to find HUGGINGFACE_API_KEY. Please add it to `.env.local` or export it in your shell."
        )
        st.stop()

    uploaded_file = st.file_uploader(
        "Choose an image file",
        type=["png", "jpg", "jpeg", "webp", "gif"],
    )

    if uploaded_file is None:
        st.info("Upload an image to begin analysis.")
        return

    image_bytes = uploaded_file.read()
    st.image(image_bytes, caption="Uploaded image", use_column_width=True)
    st.write(
        f"**File:** {uploaded_file.name}\n"
        f"**Size:** {uploaded_file.size / 1024:.1f} KB"
    )

    if uploaded_file.size > 5 * 1024 * 1024:
        st.warning("Image is larger than 5MB. Please upload a smaller file.")
        return

    if st.button("Analyze Image"):
        with st.spinner("Analyzing image with Hugging Face models..."):
            try:
                detection_raw = call_huggingface_api(DETECTION_MODEL, image_bytes)
                caption_raw = call_huggingface_api(CAPTION_MODEL, image_bytes)

                objects = parse_detection_result(detection_raw)
                caption = parse_caption_result(caption_raw)

                st.subheader("Caption")
                st.markdown(f"> {caption}")

                st.subheader("Detected Objects")
                if objects:
                    st.table(format_results(objects))
                else:
                    st.info("No objects were detected in the image.")

                with st.expander("Raw model responses"):
                    st.write("### Detection response")
                    st.json(detection_raw)
                    st.write("### Caption response")
                    st.json(caption_raw)

            except Exception as error:
                st.error(f"Analysis failed: {error}")

    st.markdown(
        "---\n"
        "**How to use:** upload an image, then click **Analyze Image**. "
        "The app sends the image to Hugging Face for YOLOv8 object detection and BLIP captioning."
    )


if __name__ == "__main__":
    main()
