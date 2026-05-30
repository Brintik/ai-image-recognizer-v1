import cv2
import albumentations as A
import os

# Define the intense augmentation pipeline
transform = A.Compose([
    # 1. Simulate blurry images (motion blur from a moving camera)
    A.MotionBlur(blur_limit=15, p=0.5),
    
    # 2. Simulate poor focus / low quality
    A.GaussianBlur(blur_limit=(3, 7), p=0.4),
    A.ImageCompression(quality_lower=40, quality_upper=80, p=0.3),
    
    # 3. Simulate "half-missing" or obscured parts (cuts out random black boxes)
    A.CoarseDropout(max_holes=8, max_height=64, max_width=64, fill_value=0, p=0.6),
    
    # 4. Simulate different angles and lighting
    A.RandomBrightnessContrast(p=0.5),
    A.Rotate(limit=25, p=0.5)
])

def augment_image(image_path, output_dir, num_variations=3):
    """
    Takes an input image and generates multiple messy variations for training.
    """
    # Read image using OpenCV
    image = cv2.imread(image_path)
    if image is None:
        print(f"Error loading {image_path}")
        return

    image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
    base_name = os.path.basename(image_path).split('.')[0]

    # Generate variations
    for i in range(num_variations):
        augmented = transform(image=image)
        aug_img = augmented['image']
        
        # Convert back to BGR for saving
        aug_img_bgr = cv2.cvtColor(aug_img, cv2.COLOR_RGB2BGR)
        
        save_path = os.path.join(output_dir, f"{base_name}_aug_{i}.jpg")
        cv2.imwrite(save_path, aug_img_bgr)
        print(f"Saved augmented image: {save_path}")

# Example usage (commented out until we have data)
# if __name__ == "__main__":
#     augment_image("datasets/sample_dog.jpg", "datasets/augmented_output/")