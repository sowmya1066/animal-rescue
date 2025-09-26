from flask import Flask, render_template, request, jsonify, send_file
from flask_sqlalchemy import SQLAlchemy
from flask_migrate import Migrate
import os
from datetime import datetime
import json
from werkzeug.utils import secure_filename
import base64
from io import BytesIO
from PIL import Image
import cv2
import numpy as np
import tensorflow as tf
from model_utils import DogClassifier, LocationUtils
import pandas as pd
import matplotlib
matplotlib.use('Agg')
import matplotlib.pyplot as plt
import seaborn as sns
from reportlab.lib.pagesizes import letter
from reportlab.platypus import SimpleDocTemplate, Paragraph, Spacer, Table, TableStyle, Image as RLImage
from reportlab.lib.styles import getSampleStyleSheet
from reportlab.lib import colors
import io

app = Flask(__name__)
app.config['SECRET_KEY'] = 'your-secret-key-here'
app.config['SQLALCHEMY_DATABASE_URI'] = 'sqlite:///stray_dogs.db'
app.config['SQLALCHEMY_TRACK_MODIFICATIONS'] = False
app.config['UPLOAD_FOLDER'] = 'uploads'
app.config['MAX_CONTENT_LENGTH'] = 16 * 1024 * 1024  # 16MB max file size

# Create upload directory
os.makedirs(app.config['UPLOAD_FOLDER'], exist_ok=True)
os.makedirs('static/reports', exist_ok=True)

db = SQLAlchemy(app)
migrate = Migrate(app, db)

# Initialize AI models
dog_classifier = DogClassifier()
location_utils = LocationUtils()

# Database Models
class DogRecord(db.Model):
    id = db.Column(db.Integer, primary_key=True)
    image_path = db.Column(db.String(200), nullable=False)
    is_stray = db.Column(db.Boolean, nullable=False)
    condition = db.Column(db.String(50), nullable=False)  # healthy, injured, sick, puppy
    breed = db.Column(db.String(100), nullable=True)
    color = db.Column(db.String(50), nullable=True)
    location_lat = db.Column(db.Float, nullable=True)
    location_lng = db.Column(db.Float, nullable=True)
    location_address = db.Column(db.String(200), nullable=True)
    confidence_score = db.Column(db.Float, nullable=False)
    created_at = db.Column(db.DateTime, default=datetime.utcnow)
    notes = db.Column(db.Text, nullable=True)

    def to_dict(self):
        return {
            'id': self.id,
            'image_path': self.image_path,
            'is_stray': self.is_stray,
            'condition': self.condition,
            'breed': self.breed,
            'color': self.color,
            'location_lat': self.location_lat,
            'location_lng': self.location_lng,
            'location_address': self.location_address,
            'confidence_score': self.confidence_score,
            'created_at': self.created_at.isoformat(),
            'notes': self.notes
        }

@app.route('/')
def index():
    return render_template('index.html')

@app.route('/upload', methods=['POST'])
def upload_image():
    try:
        if 'image' not in request.files:
            return jsonify({'error': 'No image file provided'}), 400
        
        file = request.files['image']
        if file.filename == '':
            return jsonify({'error': 'No image selected'}), 400
        
        if file and allowed_file(file.filename):
            filename = secure_filename(file.filename)
            timestamp = datetime.now().strftime('%Y%m%d_%H%M%S')
            filename = f"{timestamp}_{filename}"
            filepath = os.path.join(app.config['UPLOAD_FOLDER'], filename)
            file.save(filepath)
            
            # Get location data if provided
            location_data = request.form.get('location', '{}')
            location_json = json.loads(location_data) if location_data else {}
            
            # Process image with AI
            result = dog_classifier.classify_dog(filepath)
            
            # Create database record
            dog_record = DogRecord(
                image_path=filepath,
                is_stray=result['is_stray'],
                condition=result['condition'],
                breed=result['breed'],
                color=result['color'],
                location_lat=location_json.get('lat'),
                location_lng=location_json.get('lng'),
                location_address=location_json.get('address'),
                confidence_score=result['confidence'],
                notes=request.form.get('notes', '')
            )
            
            db.session.add(dog_record)
            db.session.commit()
            
            return jsonify({
                'success': True,
                'result': result,
                'record_id': dog_record.id
            })
        else:
            return jsonify({'error': 'Invalid file type'}), 400
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/dashboard')
def dashboard():
    return render_template('dashboard.html')

@app.route('/api/stats')
def get_stats():
    try:
        total_dogs = DogRecord.query.count()
        stray_dogs = DogRecord.query.filter_by(is_stray=True).count()
        pet_dogs = total_dogs - stray_dogs
        
        condition_stats = db.session.query(
            DogRecord.condition, 
            db.func.count(DogRecord.id)
        ).group_by(DogRecord.condition).all()
        
        breed_stats = db.session.query(
            DogRecord.breed, 
            db.func.count(DogRecord.id)
        ).filter(DogRecord.breed.isnot(None)).group_by(DogRecord.breed).all()
        
        recent_records = DogRecord.query.order_by(DogRecord.created_at.desc()).limit(10).all()
        
        return jsonify({
            'total_dogs': total_dogs,
            'stray_dogs': stray_dogs,
            'pet_dogs': pet_dogs,
            'condition_stats': dict(condition_stats),
            'breed_stats': dict(breed_stats),
            'recent_records': [record.to_dict() for record in recent_records]
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/api/records')
def get_records():
    try:
        page = request.args.get('page', 1, type=int)
        per_page = request.args.get('per_page', 20, type=int)
        
        records = DogRecord.query.paginate(
            page=page, per_page=per_page, error_out=False
        )
        
        return jsonify({
            'records': [record.to_dict() for record in records.items],
            'total': records.total,
            'pages': records.pages,
            'current_page': page
        })
    except Exception as e:
        return jsonify({'error': str(e)}), 500

@app.route('/generate_report')
def generate_report():
    try:
        report_type = request.args.get('type', 'pdf')
        
        if report_type == 'pdf':
            return generate_pdf_report()
        elif report_type == 'csv':
            return generate_csv_report()
        else:
            return jsonify({'error': 'Invalid report type'}), 400
            
    except Exception as e:
        return jsonify({'error': str(e)}), 500

def generate_pdf_report():
    # Get all records
    records = DogRecord.query.all()
    
    # Create PDF
    buffer = BytesIO()
    doc = SimpleDocTemplate(buffer, pagesize=letter)
    styles = getSampleStyleSheet()
    story = []
    
    # Title
    title = Paragraph("Stray Dog Detection Report", styles['Title'])
    story.append(title)
    story.append(Spacer(1, 12))
    
    # Summary statistics
    total_dogs = len(records)
    stray_dogs = len([r for r in records if r.is_stray])
    pet_dogs = total_dogs - stray_dogs
    
    summary_data = [
        ['Metric', 'Count'],
        ['Total Dogs Detected', str(total_dogs)],
        ['Stray Dogs', str(stray_dogs)],
        ['Pet Dogs', str(pet_dogs)],
        ['Stray Percentage', f"{(stray_dogs/total_dogs*100):.1f}%" if total_dogs > 0 else "0%"]
    ]
    
    summary_table = Table(summary_data)
    summary_table.setStyle(TableStyle([
        ('BACKGROUND', (0, 0), (-1, 0), colors.grey),
        ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
        ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
        ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
        ('FONTSIZE', (0, 0), (-1, 0), 14),
        ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
        ('BACKGROUND', (0, 1), (-1, -1), colors.beige),
        ('GRID', (0, 0), (-1, -1), 1, colors.black)
    ]))
    
    story.append(Paragraph("Summary Statistics", styles['Heading2']))
    story.append(summary_table)
    story.append(Spacer(1, 12))
    
    # Recent records
    story.append(Paragraph("Recent Detections", styles['Heading2']))
    recent_records = records[-10:] if len(records) > 10 else records
    
    if recent_records:
        records_data = [['ID', 'Date', 'Type', 'Condition', 'Breed', 'Location']]
        for record in recent_records:
            records_data.append([
                str(record.id),
                record.created_at.strftime('%Y-%m-%d %H:%M'),
                'Stray' if record.is_stray else 'Pet',
                record.condition,
                record.breed or 'Unknown',
                record.location_address or 'Not specified'
            ])
        
        records_table = Table(records_data)
        records_table.setStyle(TableStyle([
            ('BACKGROUND', (0, 0), (-1, 0), colors.grey),
            ('TEXTCOLOR', (0, 0), (-1, 0), colors.whitesmoke),
            ('ALIGN', (0, 0), (-1, -1), 'CENTER'),
            ('FONTNAME', (0, 0), (-1, 0), 'Helvetica-Bold'),
            ('FONTSIZE', (0, 0), (-1, 0), 10),
            ('BOTTOMPADDING', (0, 0), (-1, 0), 12),
            ('BACKGROUND', (0, 1), (-1, -1), colors.beige),
            ('GRID', (0, 0), (-1, -1), 1, colors.black),
            ('FONTSIZE', (0, 1), (-1, -1), 8)
        ]))
        
        story.append(records_table)
    
    doc.build(story)
    buffer.seek(0)
    
    return send_file(
        buffer,
        as_attachment=True,
        download_name=f'stray_dog_report_{datetime.now().strftime("%Y%m%d_%H%M%S")}.pdf',
        mimetype='application/pdf'
    )

def generate_csv_report():
    records = DogRecord.query.all()
    
    data = []
    for record in records:
        data.append({
            'ID': record.id,
            'Date': record.created_at.strftime('%Y-%m-%d %H:%M:%S'),
            'Is Stray': record.is_stray,
            'Condition': record.condition,
            'Breed': record.breed or 'Unknown',
            'Color': record.color or 'Unknown',
            'Location': record.location_address or 'Not specified',
            'Confidence': record.confidence_score,
            'Notes': record.notes or ''
        })
    
    df = pd.DataFrame(data)
    buffer = BytesIO()
    df.to_csv(buffer, index=False)
    buffer.seek(0)
    
    return send_file(
        buffer,
        as_attachment=True,
        download_name=f'stray_dog_report_{datetime.now().strftime("%Y%m%d_%H%M%S")}.csv',
        mimetype='text/csv'
    )

def allowed_file(filename):
    ALLOWED_EXTENSIONS = {'png', 'jpg', 'jpeg', 'gif', 'bmp'}
    return '.' in filename and filename.rsplit('.', 1)[1].lower() in ALLOWED_EXTENSIONS

if __name__ == '__main__':
    with app.app_context():
        db.create_all()
    app.run(debug=True, host='0.0.0.0', port=5000)
