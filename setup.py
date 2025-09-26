#!/usr/bin/env python3
"""
Setup script for Stray Dog Detection and Welfare Assistance System
"""

import os
import sys
import subprocess
import sqlite3
from pathlib import Path

def run_command(command, description):
    """Run a command and handle errors"""
    print(f"🔄 {description}...")
    try:
        result = subprocess.run(command, shell=True, check=True, capture_output=True, text=True)
        print(f"✅ {description} completed successfully")
        return True
    except subprocess.CalledProcessError as e:
        print(f"❌ {description} failed: {e.stderr}")
        return False

def create_directories():
    """Create necessary directories"""
    directories = [
        'uploads',
        'static/images',
        'static/reports',
        'models',
        'migrations'
    ]
    
    for directory in directories:
        Path(directory).mkdir(parents=True, exist_ok=True)
        print(f"📁 Created directory: {directory}")

def install_dependencies():
    """Install Python dependencies"""
    return run_command("pip install -r requirements.txt", "Installing dependencies")

def initialize_database():
    """Initialize the SQLite database"""
    print("🔄 Initializing database...")
    try:
        from app import app, db
        with app.app_context():
            db.create_all()
        print("✅ Database initialized successfully")
        return True
    except Exception as e:
        print(f"❌ Database initialization failed: {e}")
        return False

def create_sample_data():
    """Create sample data for testing"""
    print("🔄 Creating sample data...")
    try:
        from app import app, db, DogRecord
        from datetime import datetime, timedelta
        import random
        
        with app.app_context():
            # Check if data already exists
            if DogRecord.query.count() > 0:
                print("ℹ️  Sample data already exists, skipping...")
                return True
            
            # Create sample records
            sample_records = [
                DogRecord(
                    image_path='uploads/sample1.jpg',
                    is_stray=True,
                    condition='healthy',
                    breed='Indian Pariah',
                    color='Brown',
                    location_lat=12.9716,
                    location_lng=77.5946,
                    location_address='Bangalore, Karnataka, India',
                    confidence_score=0.85,
                    created_at=datetime.now() - timedelta(days=1),
                    notes='Found near park entrance'
                ),
                DogRecord(
                    image_path='uploads/sample2.jpg',
                    is_stray=True,
                    condition='injured',
                    breed='Mixed Breed',
                    color='Black',
                    location_lat=19.0760,
                    location_lng=72.8777,
                    location_address='Mumbai, Maharashtra, India',
                    confidence_score=0.92,
                    created_at=datetime.now() - timedelta(hours=6),
                    notes='Limping on front leg'
                ),
                DogRecord(
                    image_path='uploads/sample3.jpg',
                    is_stray=False,
                    condition='healthy',
                    breed='Labrador Retriever',
                    color='Golden',
                    location_lat=28.7041,
                    location_lng=77.1025,
                    location_address='New Delhi, India',
                    confidence_score=0.78,
                    created_at=datetime.now() - timedelta(hours=2),
                    notes='Well-groomed pet with collar'
                )
            ]
            
            for record in sample_records:
                db.session.add(record)
            
            db.session.commit()
            print("✅ Sample data created successfully")
            return True
    except Exception as e:
        print(f"❌ Sample data creation failed: {e}")
        return False

def main():
    """Main setup function"""
    print("🐕 Setting up Stray Dog Detection and Welfare Assistance System")
    print("=" * 60)
    
    # Check Python version
    if sys.version_info < (3, 8):
        print("❌ Python 3.8 or higher is required")
        sys.exit(1)
    
    print(f"✅ Python {sys.version.split()[0]} detected")
    
    # Create directories
    create_directories()
    
    # Install dependencies
    if not install_dependencies():
        print("❌ Setup failed at dependency installation")
        sys.exit(1)
    
    # Initialize database
    if not initialize_database():
        print("❌ Setup failed at database initialization")
        sys.exit(1)
    
    # Create sample data
    create_sample_data()
    
    print("\n" + "=" * 60)
    print("🎉 Setup completed successfully!")
    print("\nTo start the application, run:")
    print("   python app.py")
    print("\nThen open your browser and go to:")
    print("   http://localhost:5000")
    print("\nFor more information, see README.md")
    print("=" * 60)

if __name__ == "__main__":
    main()
