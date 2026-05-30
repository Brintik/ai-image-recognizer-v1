from fastapi import FastAPI, File, UploadFile
from fastapi.middleware.cors import CORSMiddleware
from ultralytics import YOLO
from PIL import Image
import io

# Initialize the FastAPI app
app = FastAPI(title="Accurate Image Recognizer API")

# Allow the frontend to talk to this backend
app.add_middleware(
    CORSMiddleware,
    allow_origins=["*"],  # In production, change this to your frontend URL
    allow_credentials=True,
    allow_methods=["*"],
    allow_headers=["*"],
)

print("Loading AI Model...")
# This automatically downloads the 20MB COCO weights (yolov8n.pt) the first time it runs
model = YOLO("yolov8n.pt") 
print("Model loaded successfully!")

@app.get('/')
def read_root():
    return {'status': 'API is running', 'model': 'YOLOv8 Nano (Pre-trained COCO)'}

@app.post("/api/predict")
async def predict(file: UploadFile = File(...)):
    """
    Receives an image, passes it to YOLOv8, and returns the detected objects.
    """
    try:
        # 1. Read the uploaded image file into memory
        image_bytes = await file.read()
        image = Image.open(io.BytesIO(image_bytes)).convert("RGB")
        
        # 2. Run the image through the AI model
        results = model(image)
        
        # 3. Parse the raw YOLO output into clean JSON data
        detections = []
        for r in results:
            for box in r.boxes:
                detections.append({
                    "class_name": model.names[int(box.cls)],   # e.g., "dog", "dining table"
                    "confidence": round(float(box.conf), 3),   # e.g., 0.942
                    "bounding_box": [round(i, 1) for i in box.xyxy[0].tolist()] # [x1, y1, x2, y2]
                })
        
        return {
            "success": True,
            "filename": file.filename,
            "detections": detections
        }

    except Exception as e:
        return {"success": False, "error": str(e)}