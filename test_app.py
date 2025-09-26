#!/usr/bin/env python3
"""
Simple test script for the Stray Dog Detection System
"""

import os
import sys
import tempfile
from PIL import Image
import numpy as np

def create_test_image():
    """Create a simple test image"""
    # Create a simple 224x224 RGB image
    img_array = np.random.randint(0, 255, (224, 224, 3), dtype=np.uint8)
    img = Image.fromarray(img_array)
    
    # Save to temporary file
    temp_file = tempfile.NamedTemporaryFile(suffix='.jpg', delete=False)
    img.save(temp_file.name)
    temp_file.close()
    
    return temp_file.name

def test_imports():
    """Test if all required modules can be imported"""
    print("🔄 Testing imports...")
    
    try:
        import flask
        print("✅ Flask imported successfully")
    except ImportError as e:
        print(f"❌ Flask import failed: {e}")
        return False
    
    try:
        import tensorflow as tf
        print("✅ TensorFlow imported successfully")
    except ImportError as e:
        print(f"❌ TensorFlow import failed: {e}")
        return False
    
    try:
        import cv2
        print("✅ OpenCV imported successfully")
    except ImportError as e:
        print(f"❌ OpenCV import failed: {e}")
        return False
    
    try:
        import pandas as pd
        print("✅ Pandas imported successfully")
    except ImportError as e:
        print(f"❌ Pandas import failed: {e}")
        return False
    
    return True

def test_model_creation():
    """Test if the model can be created"""
    print("🔄 Testing model creation...")
    
    try:
        from model_utils import DogClassifier
        classifier = DogClassifier()
        print("✅ Dog classifier created successfully")
        
        # Test with a sample image
        test_image = create_test_image()
        result = classifier.classify_dog(test_image)
        
        print(f"✅ Classification test successful: {result}")
        
        # Clean up
        os.unlink(test_image)
        
        return True
    except Exception as e:
        print(f"❌ Model creation failed: {e}")
        return False

def test_database():
    """Test database initialization"""
    print("🔄 Testing database...")
    
    try:
        from app import app, db, DogRecord
        
        with app.app_context():
            # Test database creation
            db.create_all()
            print("✅ Database tables created successfully")
            
            # Test record creation
            test_record = DogRecord(
                image_path='test.jpg',
                is_stray=True,
                condition='healthy',
                breed='Test Breed',
                color='Brown',
                confidence_score=0.8
            )
            
            db.session.add(test_record)
            db.session.commit()
            print("✅ Test record created successfully")
            
            # Test record retrieval
            records = DogRecord.query.all()
            print(f"✅ Found {len(records)} records in database")
            
            # Clean up test record
            db.session.delete(test_record)
            db.session.commit()
            print("✅ Test record cleaned up")
        
        return True
    except Exception as e:
        print(f"❌ Database test failed: {e}")
        return False

def main():
    """Run all tests"""
    print("🐕 Testing Stray Dog Detection System")
    print("=" * 50)
    
    tests = [
        ("Import Test", test_imports),
        ("Model Creation Test", test_model_creation),
        ("Database Test", test_database)
    ]
    
    passed = 0
    total = len(tests)
    
    for test_name, test_func in tests:
        print(f"\n📋 Running {test_name}...")
        if test_func():
            passed += 1
            print(f"✅ {test_name} PASSED")
        else:
            print(f"❌ {test_name} FAILED")
    
    print("\n" + "=" * 50)
    print(f"📊 Test Results: {passed}/{total} tests passed")
    
    if passed == total:
        print("🎉 All tests passed! The application is ready to run.")
        print("\nTo start the application, run:")
        print("   python app.py")
    else:
        print("⚠️  Some tests failed. Please check the errors above.")
        print("You may need to install missing dependencies:")
        print("   pip install -r requirements.txt")
    
    return passed == total

if __name__ == "__main__":
    success = main()
    sys.exit(0 if success else 1)
