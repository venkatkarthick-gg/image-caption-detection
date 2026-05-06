import { NextRequest, NextResponse } from 'next/server';

const HF_API_URL = 'https://api-inference.huggingface.co/models';

async function callHuggingFaceAPI(
  modelId: string,
  imageBuffer: ArrayBuffer
): Promise<unknown> {
  const response = await fetch(`${HF_API_URL}/${modelId}`, {
    headers: {
      Authorization: `Bearer ${process.env.HUGGINGFACE_API_KEY}`,
    },
    method: 'POST',
    body: imageBuffer,
  });

  if (!response.ok) {
    const error = await response.text();
    throw new Error(`HuggingFace API error: ${error}`);
  }

  return response.json();
}

export async function POST(request: NextRequest) {
  try {
    // Check if API key is set
    if (!process.env.HUGGINGFACE_API_KEY) {
      return NextResponse.json(
        {
          error: 'HUGGINGFACE_API_KEY is not configured. Please set it in your environment variables.',
        },
        { status: 500 }
      );
    }

    // Get form data
    const formData = await request.formData();
    const imageFile = formData.get('image') as File;

    if (!imageFile) {
      return NextResponse.json(
        { error: 'No image provided' },
        { status: 400 }
      );
    }

    // Convert file to ArrayBuffer
    const imageBuffer = await imageFile.arrayBuffer();

    // Convert buffer to base64 for storing
    const base64Image = Buffer.from(imageBuffer).toString('base64');
    const imageUrl = `data:${imageFile.type};base64,${base64Image}`;

    // Call YOLOv8 for object detection
    let detectionResults: unknown[] = [];
    try {
      const detectionData = await callHuggingFaceAPI(
        'facebook/detr-resnet-50',
        imageBuffer
      );

      // Handle different response formats
      if (Array.isArray(detectionData)) {
        detectionResults = detectionData.map((item: any) => ({
          label: item.label || item.class || 'Unknown',
          score: item.score || 0,
          box: item.box || null,
        }));
      } else if (detectionData && typeof detectionData === 'object') {
        detectionResults = [
          {
            label: (detectionData as any).label || 'Unknown',
            score: (detectionData as any).score || 0,
          },
        ];
      }
    } catch (detectionError) {
      console.error('Object detection error:', detectionError);
      // Continue with empty detection results
      detectionResults = [];
    }

    // Call BLIP for image captioning
    let caption = 'Unable to generate caption';
    try {
      const captionData = await callHuggingFaceAPI(
        'Salesforce/blip-image-captioning-base',
        imageBuffer
      );

      if (Array.isArray(captionData) && captionData.length > 0) {
        caption = (captionData[0] as any).generated_text || caption;
      } else if (captionData && typeof captionData === 'object') {
        caption = (captionData as any).generated_text || caption;
      }
    } catch (captionError) {
      console.error('Caption generation error:', captionError);
      // Continue with default caption
    }

    return NextResponse.json({
      caption,
      objects: detectionResults,
      imageUrl,
    });
  } catch (error) {
    console.error('API Error:', error);
    return NextResponse.json(
      {
        error:
          error instanceof Error ? error.message : 'An error occurred processing the image',
      },
      { status: 500 }
    );
  }
}
