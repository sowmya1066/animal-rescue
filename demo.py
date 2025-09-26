#!/usr/bin/env python3
"""
Demo script for Stray Dog Detection System
This script demonstrates the key features of the system
"""

import os
import sys
import tempfile
from PIL import Image
import numpy as np
import json

def create_demo_images():
    """Create demo images for testing"""
    print("🔄 Creating demo images...")
    
    # Create uploads directory if it doesn't exist
    os.makedirs('uploads', exist_ok=True)
    
    # Create a few sample images
    demo_images = []
    
    for i in range(3):
        # Create a random image
        img_array = np.random.randint(0, 255, (224, 224, 3), dtype=np.uint8)
        img = Image.fromarray(img_array)
        
        filename = f'uploads/demo_dog_{i+1}.jpg'
        img.save(filename)
        demo_images.append(filename)
        print(f"✅ Created {filename}")
    
    return demo_images

def demo_classification():
    """Demonstrate the classification functionality"""
    print("\n🔄 Demonstrating dog classification...")
    
    try:
        from model_utils import DogClassifier
        
        classifier = DogClassifier()
        demo_images = create_demo_images()
        
        for i, image_path in enumerate(demo_images, 1):
            print(f"\n📸 Analyzing demo_dog_{i}.jpg...")
            
            result = classifier.classify_dog(image_path)
            
            print(f"   Type: {'Stray Dog' if result['is_stray'] else 'Pet Dog'}")
            print(f"   Condition: {result['condition'].title()}")
            print(f"   Breed: {result['breed']}")
            print(f"   Color: {result['color']}")
            print(f"   Confidence: {result['confidence']:.2f}")
        
        return True
    except Exception as e:
        print(f"❌ Classification demo failed: {e}")
        return False

def demo_database():
    """Demonstrate database functionality"""
    print("\n🔄 Demonstrating database operations...")
    
    try:
        from app import app, db, DogRecord
        from datetime import datetime
        
        with app.app_context():
            # Create some sample records
            sample_records = [
                {
                    'image_path': 'uploads/demo_dog_1.jpg',
                    'is_stray': True,
                    'condition': 'healthy',
                    'breed': 'Indian Pariah',
                    'color': 'Brown',
                    'location_lat': 12.9716,
                    'location_lng': 77.5946,
                    'location_address': 'Bangalore, India',
                    'confidence_score': 0.85,
                    'notes': 'Found near park'
                },
                {
                    'image_path': 'uploads/demo_dog_2.jpg',
                    'is_stray': True,
                    'condition': 'injured',
                    'breed': 'Mixed Breed',
                    'color': 'Black',
                    'location_lat': 19.0760,
                    'location_lng': 72.8777,
                    'location_address': 'Mumbai, India',
                    'confidence_score': 0.92,
                    'notes': 'Limping on front leg'
                },
                {
                    'image_path': 'uploads/demo_dog_3.jpg',
                    'is_stray': False,
                    'condition': 'healthy',
                    'breed': 'Labrador Retriever',
                    'color': 'Golden',
                    'location_lat': 28.7041,
                    'location_lng': 77.1025,
                    'location_address': 'New Delhi, India',
                    'confidence_score': 0.78,
                    'notes': 'Well-groomed pet'
                }
            ]
            
            print("📝 Creating sample records...")
            for record_data in sample_records:
                record = DogRecord(**record_data)
                db.session.add(record)
            
            db.session.commit()
            print("✅ Sample records created successfully")
            
            # Query and display records
            print("\n📊 Database Statistics:")
            total_records = DogRecord.query.count()
            stray_records = DogRecord.query.filter_by(is_stray=True).count()
            pet_records = total_records - stray_records
            
            print(f"   Total records: {total_records}")
            print(f"   Stray dogs: {stray_records}")
            print(f"   Pet dogs: {pet_records}")
            
            # Show recent records
            print("\n📋 Recent Records:")
            recent_records = DogRecord.query.order_by(DogRecord.created_at.desc()).limit(5).all()
            
            for record in recent_records:
                print(f"   ID {record.id}: {record.breed} - {'Stray' if record.is_stray else 'Pet'} - {record.condition}")
            
            return True
    except Exception as e:
        print(f"❌ Database demo failed: {e}")
        return False

def demo_api():
    """Demonstrate API functionality"""
    print("\n🔄 Demonstrating API functionality...")
    
    try:
        from app import app
        
        with app.test_client() as client:
            # Test stats API
            print("📊 Testing stats API...")
            response = client.get('/api/stats')
            if response.status_code == 200:
                stats = response.get_json()
                print(f"   Total dogs: {stats.get('total_dogs', 0)}")
                print(f"   Stray dogs: {stats.get('stray_dogs', 0)}")
                print(f"   Pet dogs: {stats.get('pet_dogs', 0)}")
                print("✅ Stats API working")
            else:
                print(f"❌ Stats API failed: {response.status_code}")
                return False
            
            # Test records API
            print("\n📋 Testing records API...")
            response = client.get('/api/records')
            if response.status_code == 200:
                records_data = response.get_json()
                print(f"   Found {len(records_data.get('records', []))} records")
                print("✅ Records API working")
            else:
                print(f"❌ Records API failed: {response.status_code}")
                return False
            
            return True
    except Exception as e:
        print(f"❌ API demo failed: {e}")
        return False

def cleanup_demo():
    """Clean up demo files"""
    print("\n🧹 Cleaning up demo files...")
    
    try:
        # Remove demo images
        for i in range(1, 4):
            filename = f'uploads/demo_dog_{i}.jpg'
            if os.path.exists(filename):
                os.remove(filename)
                print(f"✅ Removed {filename}")
        
        # Clean up database demo records
        from app import app, db, DogRecord
        with app.app_context():
            demo_records = DogRecord.query.filter(DogRecord.image_path.like('uploads/demo_dog_%')).all()
            for record in demo_records:
                db.session.delete(record)
            db.session.commit()
            print(f"✅ Removed {len(demo_records)} demo records from database")
        
        return True
    except Exception as e:
        print(f"❌ Cleanup failed: {e}")
        return False

def main():
    """Run the demo"""
    print("🐕 Stray Dog Detection System - Demo")
    print("=" * 50)
    
    demos = [
        ("Classification Demo", demo_classification),
        ("Database Demo", demo_database),
        ("API Demo", demo_api)
    ]
    
    passed = 0
    total = len(demos)
    
    for demo_name, demo_func in demos:
        print(f"\n🎬 Running {demo_name}...")
        if demo_func():
            passed += 1
            print(f"✅ {demo_name} completed successfully")
        else:
            print(f"❌ {demo_name} failed")
    
    # Cleanup
    cleanup_demo()
    
    print("\n" + "=" * 50)
    print(f"📊 Demo Results: {passed}/{total} demos completed successfully")
    
    if passed == total:
        print("🎉 All demos completed successfully!")
        print("\nThe system is working correctly. You can now:")
        print("1. Run 'python app.py' to start the web application")
        print("2. Open http://localhost:5000 in your browser")
        print("3. Upload dog images and see the AI classification in action")
    else:
        print("⚠️  Some demos failed. Please check the errors above.")
    
    return passed == total

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)
