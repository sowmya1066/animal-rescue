# Manual Installation Guide

If the `run.bat` file fails, follow these manual steps:

## Step 1: Check Python Version
```cmd
python --version
```
You need Python 3.8 or higher.

## Step 2: Create Virtual Environment
```cmd
python -m venv venv
```

## Step 3: Activate Virtual Environment
```cmd
venv\Scripts\activate
```

## Step 4: Install Dependencies (Try these in order)

### Option A: Install with specific versions
```cmd
pip install -r requirements.txt
```

### Option B: If that fails, install with latest versions
```cmd
pip install -r requirements-simple.txt
```

### Option C: If that fails, install packages one by one
```cmd
pip install Flask
pip install Flask-SQLAlchemy
pip install Pillow
pip install opencv-python
pip install tensorflow
pip install numpy
pip install pandas
pip install matplotlib
pip install seaborn
pip install reportlab
pip install geopy
pip install requests
pip install python-dotenv
```

## Step 5: Initialize Database
```cmd
python -c "from app import app, db; app.app_context().push(); db.create_all()"
```

## Step 6: Run Application
```cmd
python app.py
```

## Step 7: Open Browser
Go to: http://localhost:5000

## Troubleshooting

### If TensorFlow fails to install:
```cmd
pip install tensorflow-cpu
```

### If OpenCV fails to install:
```cmd
pip install opencv-python-headless
```

### If you get permission errors:
Run Command Prompt as Administrator

### If you get SSL errors:
```cmd
pip install --trusted-host pypi.org --trusted-host pypi.python.org --trusted-host files.pythonhosted.org -r requirements-simple.txt
```
