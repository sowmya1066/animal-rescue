'use client';

import { useState, useCallback } from 'react';
import { useDropzone } from 'react-dropzone';
import { useForm } from 'react-hook-form';
import { motion } from 'framer-motion';
import { Camera, MapPin, FileText, Upload, AlertCircle } from 'lucide-react';
import toast from 'react-hot-toast';
import { ClassificationResult, LocationData } from '@/types';
import { apiClient } from '@/lib/api';
import { validateImageFile, createImagePreview, getLocationFromCoords } from '@/lib/utils';

interface ImageUploadProps {
  onClassificationComplete: (result: ClassificationResult, preview: string) => void;
  isAnalyzing: boolean;
  setIsAnalyzing: (analyzing: boolean) => void;
}

interface FormData {
  notes: string;
  latitude: string;
  longitude: string;
}

export default function ImageUpload({ onClassificationComplete, isAnalyzing, setIsAnalyzing }: ImageUploadProps) {
  const [imageFile, setImageFile] = useState<File | null>(null);
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const [location, setLocation] = useState<LocationData | null>(null);

  const { register, handleSubmit, reset, setValue, watch } = useForm<FormData>();

  const onDrop = useCallback((acceptedFiles: File[]) => {
    const file = acceptedFiles[0];
    if (!file) return;

    const validation = validateImageFile(file);
    if (!validation.valid) {
      toast.error(validation.error!);
      return;
    }

    setImageFile(file);
    createImagePreview(file).then(setImagePreview);
  }, []);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    onDrop,
    accept: {
      'image/*': ['.jpeg', '.jpg', '.png', '.gif', '.bmp'],
    },
    multiple: false,
  });

  const getCurrentLocation = async () => {
    if (!navigator.geolocation) {
      toast.error('Geolocation is not supported by this browser');
      return;
    }

    try {
      const position = await new Promise<GeolocationPosition>((resolve, reject) => {
        navigator.geolocation.getCurrentPosition(resolve, reject, {
          enableHighAccuracy: true,
          timeout: 10000,
          maximumAge: 300000,
        });
      });

      const lat = position.coords.latitude;
      const lng = position.coords.longitude;

      setValue('latitude', lat.toString());
      setValue('longitude', lng.toString());

      try {
        const address = await getLocationFromCoords(lat, lng);
        setLocation({ lat, lng, address });
        toast.success('Location detected successfully');
      } catch (error) {
        setLocation({ lat, lng });
        toast.success('Coordinates detected successfully');
      }
    } catch (error) {
      toast.error('Unable to get location. Please enter coordinates manually.');
    }
  };

  const onSubmit = async (data: FormData) => {
    if (!imageFile) {
      toast.error('Please select an image file');
      return;
    }

    setIsAnalyzing(true);

    try {
      const formData = new FormData();
      formData.append('image', imageFile);
      formData.append('notes', data.notes || '');

      if (data.latitude && data.longitude) {
        formData.append('location', JSON.stringify({
          lat: parseFloat(data.latitude),
          lng: parseFloat(data.longitude),
        }));
      }

      const response = await apiClient.uploadImage(formData);

      if (response.success && response.result) {
        onClassificationComplete(response.result, imagePreview!);
        toast.success('Image analyzed successfully!');
      } else {
        throw new Error(response.error || 'Classification failed');
      }
    } catch (error) {
      console.error('Upload error:', error);
      toast.error('Failed to analyze image. Please try again.');
    } finally {
      setIsAnalyzing(false);
    }
  };

  const resetForm = () => {
    setImageFile(null);
    setImagePreview(null);
    setLocation(null);
    reset();
  };

  return (
    <div className="card">
      <div className="card-header">
        <h3 className="text-lg font-semibold text-gray-900 flex items-center">
          <Camera className="w-5 h-5 mr-2" />
          Upload Dog Image for Analysis
        </h3>
      </div>
      <div className="card-body">
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
          {/* Image Upload Area */}
          <div>
            <label className="form-label">Select Dog Image</label>
            <div
              {...getRootProps()}
              className={`border-2 border-dashed rounded-lg p-8 text-center cursor-pointer transition-colors ${
                isDragActive
                  ? 'border-primary-500 bg-primary-50'
                  : 'border-gray-300 hover:border-gray-400'
              }`}
            >
              <input {...getInputProps()} />
              {imagePreview ? (
                <div className="space-y-4">
                  <img
                    src={imagePreview}
                    alt="Preview"
                    className="mx-auto max-h-64 rounded-lg shadow-sm"
                  />
                  <p className="text-sm text-gray-600">
                    {imageFile?.name} ({(imageFile?.size! / 1024 / 1024).toFixed(2)} MB)
                  </p>
                  <button
                    type="button"
                    onClick={resetForm}
                    className="text-sm text-primary-600 hover:text-primary-700"
                  >
                    Choose different image
                  </button>
                </div>
              ) : (
                <div className="space-y-4">
                  <Upload className="w-12 h-12 text-gray-400 mx-auto" />
                  <div>
                    <p className="text-lg font-medium text-gray-900">
                      {isDragActive ? 'Drop the image here' : 'Drag & drop an image here'}
                    </p>
                    <p className="text-sm text-gray-500">
                      or click to select a file
                    </p>
                  </div>
                  <p className="text-xs text-gray-400">
                    Supported formats: JPG, PNG, GIF, BMP (Max 16MB)
                  </p>
                </div>
              )}
            </div>
          </div>

          {/* Additional Notes */}
          <div>
            <label htmlFor="notes" className="form-label">
              Additional Notes (Optional)
            </label>
            <textarea
              {...register('notes')}
              id="notes"
              rows={3}
              className="form-input"
              placeholder="Add any additional information about the dog..."
            />
          </div>

          {/* Location Information */}
          <div>
            <label className="form-label">Location Information</label>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <input
                  {...register('latitude')}
                  type="number"
                  step="any"
                  placeholder="Latitude"
                  className="form-input"
                />
              </div>
              <div>
                <input
                  {...register('longitude')}
                  type="number"
                  step="any"
                  placeholder="Longitude"
                  className="form-input"
                />
              </div>
            </div>
            <div className="mt-2 flex items-center space-x-4">
              <button
                type="button"
                onClick={getCurrentLocation}
                className="btn-outline text-sm flex items-center"
              >
                <MapPin className="w-4 h-4 mr-1" />
                Get Current Location
              </button>
              <span className="text-sm text-gray-500">
                Or enter coordinates manually
              </span>
            </div>
            {location?.address && (
              <p className="text-sm text-gray-600 mt-2">
                📍 {location.address}
              </p>
            )}
          </div>

          {/* Submit Button */}
          <div className="flex justify-center">
            <button
              type="submit"
              disabled={!imageFile || isAnalyzing}
              className="btn-primary px-8 py-3 text-lg disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isAnalyzing ? (
                <div className="flex items-center">
                  <div className="spinner w-5 h-5 mr-2" />
                  Analyzing Image...
                </div>
              ) : (
                <div className="flex items-center">
                  <Upload className="w-5 h-5 mr-2" />
                  Analyze Image
                </div>
              )}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
