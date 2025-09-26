# Stray Dog Detection and Welfare Assistance System

An AI-powered web application for detecting and classifying stray dogs, designed to help NGOs and municipal authorities manage stray dog populations more effectively.

## 🐕 Features

- **AI-Powered Detection**: Upload dog images for automatic classification as stray or pet
- **Health Assessment**: Classify dogs as healthy, injured, or sick
- **Breed Recognition**: Identify common dog breeds including Indian Pariah
- **Location Tagging**: GPS-based location tracking for rescue operations
- **Data Visualization**: Interactive dashboard with charts and statistics
- **Report Generation**: Export data as PDF or CSV for NGOs and authorities
- **Responsive Design**: Works on desktop and mobile devices

## 🚀 Quick Start

### Prerequisites

- Python 3.8 or higher
- Node.js 18+ (for frontend)
- pip (Python package installer)
- npm/yarn (for frontend)

### Option 1: Full Stack Setup (Recommended)

1. **Clone or download the project**
   ```bash
   git clone <repository-url>
   cd stray-dog-detection
   ```

2. **Setup Backend (Flask)**
   ```bash
   # Create virtual environment
   python -m venv venv
   
   # Activate (Windows)
   venv\Scripts\activate
   
   # Activate (macOS/Linux)
   source venv/bin/activate
   
   # Install dependencies
   pip install -r requirements.txt
   
   # Initialize database
   python -c "from app import app, db; app.app_context().push(); db.create_all()"
   
   # Start backend
   python app.py
   ```

3. **Setup Frontend (Next.js) - New Terminal**
   ```bash
   # Navigate to frontend
   cd frontend
   
   # Install dependencies
   npm install
   
   # Start frontend
   npm run dev
   ```

4. **Access the Application**
   - **Modern Frontend**: http://localhost:3000 (Next.js + TypeScript)
   - **Classic Frontend**: http://localhost:5000 (Flask templates)

### Option 2: Backend Only

Follow steps 1-2 above, then access at `http://localhost:5000`

### Option 3: Quick Setup Scripts

**Windows:**
```bash
# Backend
run.bat

# Frontend (in new terminal)
setup-frontend.bat
cd frontend && npm run dev
```

**macOS/Linux:**
```bash
# Backend
./run.sh

# Frontend (in new terminal)
./setup-frontend.sh
cd frontend && npm run dev
```

## 📱 Usage

### Upload and Analyze Images

1. Go to the main page (`/`)
2. Click "Choose File" and select a dog image
3. Add optional notes and location information
4. Click "Analyze Image" to process with AI
5. View results and save the record

### View Dashboard

1. Navigate to the dashboard (`/dashboard`)
2. View statistics and charts
3. Generate reports for NGOs/authorities
4. Export data in various formats

## 🏗️ Project Structure

```
stray-dog-detection/
├── app.py                 # Main Flask application
├── model_utils.py         # AI/ML model utilities
├── requirements.txt       # Python dependencies
├── README.md             # This file
├── templates/            # HTML templates
│   ├── base.html
│   ├── index.html
│   └── dashboard.html
├── static/               # Static assets
│   ├── css/
│   │   └── style.css
│   ├── js/
│   │   └── main.js
│   └── images/
├── uploads/              # Uploaded images (created automatically)
├── models/               # AI model files (created automatically)
└── stray_dogs.db         # SQLite database (created automatically)
```

## 🤖 AI Model Details

The system uses a custom CNN (Convolutional Neural Network) model for dog classification:

- **Input**: 224x224 RGB images
- **Output**: Classification as stray/pet and health condition
- **Features**: Breed detection, color analysis, health assessment
- **Framework**: TensorFlow/Keras

### Model Classes

1. **Stray vs Pet Classification**
   - Stray Dog (Healthy)
   - Stray Dog (Injured)
   - Pet Dog (Healthy)
   - Pet Dog (Sick)

2. **Breed Recognition**
   - Indian Pariah (most common stray breed)
   - Labrador Retriever
   - Golden Retriever
   - German Shepherd
   - And 16+ other breeds

3. **Color Detection**
   - Black, Brown, White, Golden
   - Gray, Mixed, Spotted, Brindle

## 📊 Database Schema

The application uses SQLite with the following main table:

```sql
CREATE TABLE dog_record (
    id INTEGER PRIMARY KEY,
    image_path VARCHAR(200) NOT NULL,
    is_stray BOOLEAN NOT NULL,
    condition VARCHAR(50) NOT NULL,
    breed VARCHAR(100),
    color VARCHAR(50),
    location_lat FLOAT,
    location_lng FLOAT,
    location_address VARCHAR(200),
    confidence_score FLOAT NOT NULL,
    created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
    notes TEXT
);
```

## 🔧 Configuration

### Environment Variables

Create a `.env` file in the project root:

```env
FLASK_ENV=development
SECRET_KEY=your-secret-key-here
DATABASE_URL=sqlite:///stray_dogs.db
UPLOAD_FOLDER=uploads
MAX_CONTENT_LENGTH=16777216
```

### Model Training

To improve the AI model:

1. Collect more training data
2. Retrain the model with new data
3. Replace `models/dog_classifier.h5` with the new model
4. Restart the application

## 📈 API Endpoints

- `GET /` - Main upload page
- `POST /upload` - Upload and analyze image
- `GET /dashboard` - Analytics dashboard
- `GET /api/stats` - Get statistics data
- `GET /api/records` - Get paginated records
- `GET /generate_report?type=pdf` - Generate PDF report
- `GET /generate_report?type=csv` - Generate CSV report

## 🚀 Deployment

### Local Development
```bash
python app.py
```

### Production (using Gunicorn)
```bash
gunicorn -w 4 -b 0.0.0.0:5000 app:app
```

### Docker Deployment
```dockerfile
FROM python:3.9-slim
WORKDIR /app
COPY requirements.txt .
RUN pip install -r requirements.txt
COPY . .
EXPOSE 5000
CMD ["gunicorn", "-w", "4", "-b", "0.0.0.0:5000", "app:app"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📝 License

This project is open source and available under the MIT License.

## 🙏 Acknowledgments

- TensorFlow team for the ML framework
- Bootstrap for the UI components
- Chart.js for data visualization
- The open-source community for various libraries

## 📞 Support

For questions or support, please:
1. Check the documentation
2. Search existing issues
3. Create a new issue with detailed information

## 🎯 Future Enhancements

- [ ] Real-time notifications for NGOs
- [ ] Mobile app version
- [ ] Integration with municipal databases
- [ ] Advanced health condition detection
- [ ] Multi-language support
- [ ] Cloud deployment options
- [ ] API for third-party integrations

---

**Built with ❤️ for Animal Welfare**
