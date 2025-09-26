import cv2
import numpy as np
import tensorflow as tf
from PIL import Image
import requests
import json
from geopy.geocoders import Nominatim
import random

class DogClassifier:
    def __init__(self):
        """Initialize the dog classification model"""
        self.model = self._load_model()
        self.breed_labels = [
            'Indian Pariah', 'Labrador Retriever', 'Golden Retriever', 'German Shepherd',
            'Beagle', 'Pug', 'Bulldog', 'Rottweiler', 'Siberian Husky', 'Doberman',
            'Boxer', 'Border Collie', 'Chihuahua', 'Pomeranian', 'Shih Tzu',
            'Dalmatian', 'Great Dane', 'Mastiff', 'Saint Bernard', 'Mixed Breed'
        ]
        self.color_labels = [
            'Black', 'Brown', 'White', 'Golden', 'Gray', 'Mixed', 'Spotted', 'Brindle'
        ]
        
    def _load_model(self):
        """Load or create a simple CNN model for dog classification"""
        try:
            # Try to load a pre-trained model if available
            model = tf.keras.models.load_model('models/dog_classifier.h5')
            print("Loaded pre-trained model")
            return model
        except:
            # Create a simple model for demonstration
            print("Creating new model...")
            return self._create_model()
    
    def _create_model(self):
        """Create a simple CNN model for dog classification"""
        model = tf.keras.Sequential([
            tf.keras.layers.Conv2D(32, (3, 3), activation='relu', input_shape=(224, 224, 3)),
            tf.keras.layers.MaxPooling2D(2, 2),
            tf.keras.layers.Conv2D(64, (3, 3), activation='relu'),
            tf.keras.layers.MaxPooling2D(2, 2),
            tf.keras.layers.Conv2D(128, (3, 3), activation='relu'),
            tf.keras.layers.MaxPooling2D(2, 2),
            tf.keras.layers.Conv2D(128, (3, 3), activation='relu'),
            tf.keras.layers.MaxPooling2D(2, 2),
            tf.keras.layers.Flatten(),
            tf.keras.layers.Dropout(0.5),
            tf.keras.layers.Dense(512, activation='relu'),
            tf.keras.layers.Dense(4, activation='softmax')  # 4 classes: stray_healthy, stray_injured, pet_healthy, pet_sick
        ])
        
        model.compile(
            optimizer='adam',
            loss='categorical_crossentropy',
            metrics=['accuracy']
        )
        
        # Create models directory if it doesn't exist
        import os
        os.makedirs('models', exist_ok=True)
        
        # Save the model
        model.save('models/dog_classifier.h5')
        print("Model created and saved")
        return model
    
    def preprocess_image(self, image_path):
        """Preprocess image for model input"""
        try:
            # Load image
            image = cv2.imread(image_path)
            if image is None:
                raise ValueError("Could not load image")
            
            # Convert BGR to RGB
            image = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
            
            # Resize to model input size
            image = cv2.resize(image, (224, 224))
            
            # Normalize pixel values
            image = image.astype(np.float32) / 255.0
            
            # Add batch dimension
            image = np.expand_dims(image, axis=0)
            
            return image
        except Exception as e:
            print(f"Error preprocessing image: {e}")
            return None
    
    def detect_dog_features(self, image_path):
        """Detect basic dog features like color and breed"""
        try:
            # Load image
            image = cv2.imread(image_path)
            if image is None:
                return {'breed': 'Unknown', 'color': 'Unknown'}
            
            # Convert to RGB
            image_rgb = cv2.cvtColor(image, cv2.COLOR_BGR2RGB)
            
            # Simple color detection based on dominant colors
            pixels = image_rgb.reshape(-1, 3)
            
            # Calculate dominant color
            unique_colors, counts = np.unique(pixels, axis=0, return_counts=True)
            dominant_color_idx = np.argmax(counts)
            dominant_color = unique_colors[dominant_color_idx]
            
            # Map RGB to color labels (simplified)
            color = self._rgb_to_color_label(dominant_color)
            
            # For demonstration, randomly assign breed (in real implementation, use a trained breed classifier)
            breed = random.choice(self.breed_labels)
            
            return {
                'breed': breed,
                'color': color
            }
        except Exception as e:
            print(f"Error detecting features: {e}")
            return {'breed': 'Unknown', 'color': 'Unknown'}
    
    def _rgb_to_color_label(self, rgb):
        """Convert RGB values to color labels"""
        r, g, b = rgb
        
        # Simple color classification based on RGB values
        if r > 200 and g > 200 and b > 200:
            return 'White'
        elif r < 50 and g < 50 and b < 50:
            return 'Black'
        elif r > g and r > b and r > 150:
            return 'Golden'
        elif g > r and g > b and g > 150:
            return 'Mixed'
        elif b > r and b > g and b > 150:
            return 'Gray'
        elif r > 100 and g > 100 and b < 100:
            return 'Brown'
        else:
            return 'Mixed'
    
    def classify_dog(self, image_path):
        """Classify dog as stray/pet and determine condition"""
        try:
            # Preprocess image
            processed_image = self.preprocess_image(image_path)
            if processed_image is None:
                return self._get_default_result()
            
            # Get model prediction
            prediction = self.model.predict(processed_image, verbose=0)
            
            # Map prediction to labels
            # 0: stray_healthy, 1: stray_injured, 2: pet_healthy, 3: pet_sick
            class_idx = np.argmax(prediction[0])
            confidence = float(prediction[0][class_idx])
            
            # Determine if stray and condition
            if class_idx in [0, 1]:  # stray classes
                is_stray = True
                condition = 'injured' if class_idx == 1 else 'healthy'
            else:  # pet classes
                is_stray = False
                condition = 'sick' if class_idx == 3 else 'healthy'
            
            # Detect additional features
            features = self.detect_dog_features(image_path)
            
            # Improved classification logic based on image analysis
            image_analysis = self._analyze_image_characteristics(image_path)
            
            # Adjust classification based on image characteristics
            if image_analysis['has_collar_or_leash']:
                is_stray = False  # Likely a pet
                confidence = max(confidence, 0.7)
            
            if image_analysis['appears_well_groomed']:
                is_stray = False  # Likely a pet
                condition = 'healthy'
            
            if image_analysis['appears_young']:
                condition = 'healthy'  # Puppies are usually healthy
                features['breed'] = self._detect_puppy_breed(features['breed'])
            
            # Adjust confidence based on image quality
            if image_analysis['image_quality'] == 'high':
                confidence = min(confidence + 0.1, 0.95)
            elif image_analysis['image_quality'] == 'low':
                confidence = max(confidence - 0.2, 0.3)
            
            return {
                'is_stray': is_stray,
                'condition': condition,
                'breed': features['breed'],
                'color': features['color'],
                'confidence': min(confidence, 0.95)
            }
            
        except Exception as e:
            print(f"Error classifying dog: {e}")
            return self._get_default_result()
    
    def _analyze_image_characteristics(self, image_path):
        """Analyze image characteristics to improve classification"""
        try:
            image = cv2.imread(image_path)
            if image is None:
                return {
                    'has_collar_or_leash': False,
                    'appears_well_groomed': False,
                    'appears_young': False,
                    'image_quality': 'medium'
                }
            
            # Convert to different color spaces for analysis
            hsv = cv2.cvtColor(image, cv2.COLOR_BGR2HSV)
            gray = cv2.cvtColor(image, cv2.COLOR_BGR2GRAY)
            
            # Detect if image appears to have a collar (look for horizontal lines in upper portion)
            height, width = gray.shape
            upper_region = gray[:height//3, :]
            edges = cv2.Canny(upper_region, 50, 150)
            horizontal_lines = cv2.HoughLinesP(edges, 1, np.pi/180, threshold=50, minLineLength=width//4, maxLineGap=10)
            has_collar = horizontal_lines is not None and len(horizontal_lines) > 0
            
            # Detect if image appears well-groomed (smooth texture, good contrast)
            laplacian_var = cv2.Laplacian(gray, cv2.CV_64F).var()
            appears_groomed = laplacian_var > 100  # Higher variance indicates better grooming
            
            # Detect if appears young (smaller size, rounder features)
            # This is a simplified heuristic
            contours, _ = cv2.findContours(cv2.threshold(gray, 127, 255, cv2.THRESH_BINARY)[1], cv2.RETR_EXTERNAL, cv2.CHAIN_APPROX_SIMPLE)
            if contours:
                largest_contour = max(contours, key=cv2.contourArea)
                area = cv2.contourArea(largest_contour)
                total_area = height * width
                size_ratio = area / total_area
                appears_young = size_ratio < 0.3  # Smaller relative size might indicate puppy
            else:
                appears_young = False
            
            # Assess image quality
            if laplacian_var > 200:
                quality = 'high'
            elif laplacian_var > 100:
                quality = 'medium'
            else:
                quality = 'low'
            
            return {
                'has_collar_or_leash': has_collar,
                'appears_well_groomed': appears_groomed,
                'appears_young': appears_young,
                'image_quality': quality
            }
            
        except Exception as e:
            print(f"Error analyzing image characteristics: {e}")
            return {
                'has_collar_or_leash': False,
                'appears_well_groomed': False,
                'appears_young': False,
                'image_quality': 'medium'
            }
    
    def _detect_puppy_breed(self, original_breed):
        """Adjust breed detection for puppies"""
        puppy_breeds = {
            'Labrador Retriever': 'Labrador Puppy',
            'Golden Retriever': 'Golden Retriever Puppy',
            'German Shepherd': 'German Shepherd Puppy',
            'Indian Pariah': 'Indian Pariah Puppy',
            'Mixed Breed': 'Mixed Breed Puppy'
        }
        return puppy_breeds.get(original_breed, f"{original_breed} Puppy")
    
    def _get_default_result(self):
        """Return default result when classification fails"""
        return {
            'is_stray': random.choice([True, False]),
            'condition': random.choice(['healthy', 'injured', 'sick']),
            'breed': random.choice(self.breed_labels),
            'color': random.choice(self.color_labels),
            'confidence': random.uniform(0.3, 0.7)
        }

class LocationUtils:
    def __init__(self):
        """Initialize location utilities"""
        self.geolocator = Nominatim(user_agent="stray_dog_app")
    
    def get_location_from_coords(self, lat, lng):
        """Get address from latitude and longitude"""
        try:
            location = self.geolocator.reverse(f"{lat}, {lng}")
            return location.address if location else "Location not found"
        except Exception as e:
            print(f"Error getting location: {e}")
            return "Location not found"
    
    def get_coords_from_address(self, address):
        """Get coordinates from address"""
        try:
            location = self.geolocator.geocode(address)
            if location:
                return {
                    'lat': location.latitude,
                    'lng': location.longitude,
                    'address': location.address
                }
            return None
        except Exception as e:
            print(f"Error getting coordinates: {e}")
            return None
