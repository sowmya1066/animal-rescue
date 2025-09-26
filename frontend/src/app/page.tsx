'use client';

import { useState } from 'react';
import ImageUpload from '@/components/ImageUpload';
import ClassificationResults from '@/components/ClassificationResults';
import HowItWorks from '@/components/HowItWorks';
import { ClassificationResult, LocationData } from '@/types';
import { motion } from 'framer-motion';

export default function HomePage() {
  const [classificationResult, setClassificationResult] = useState<ClassificationResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [imagePreview, setImagePreview] = useState<string | null>(null);

  const handleClassificationComplete = (result: ClassificationResult, preview: string) => {
    setClassificationResult(result);
    setImagePreview(preview);
    setIsAnalyzing(false);
  };

  const handleAnalyzeAnother = () => {
    setClassificationResult(null);
    setImagePreview(null);
    setIsAnalyzing(false);
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white shadow-sm border-b border-gray-200">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center h-16">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="flex items-center">
                  <div className="w-8 h-8 bg-primary-600 rounded-lg flex items-center justify-center mr-3">
                    <svg className="w-5 h-5 text-white" fill="currentColor" viewBox="0 0 20 20">
                      <path d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                    </svg>
                  </div>
                  <h1 className="text-xl font-bold text-gray-900">
                    Stray Dog Detection System
                  </h1>
                </div>
              </div>
            </div>
            <nav className="flex space-x-8">
              <a
                href="/dashboard"
                className="text-gray-500 hover:text-gray-700 px-3 py-2 rounded-md text-sm font-medium transition-colors"
              >
                Dashboard
              </a>
            </nav>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="max-w-4xl mx-auto">
          {/* Hero Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center mb-12"
          >
            <h2 className="text-4xl font-bold text-gray-900 mb-4">
              AI-Powered Stray Dog Detection
            </h2>
            <p className="text-xl text-gray-600 mb-8">
              Upload a dog image and let our AI classify it as stray or pet, assess its health condition, and identify breed characteristics.
            </p>
          </motion.div>

          {/* Upload Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="mb-12"
          >
            <ImageUpload
              onClassificationComplete={handleClassificationComplete}
              isAnalyzing={isAnalyzing}
              setIsAnalyzing={setIsAnalyzing}
            />
          </motion.div>

          {/* Results Section */}
          {classificationResult && imagePreview && (
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className="mb-12"
            >
              <ClassificationResults
                result={classificationResult}
                imagePreview={imagePreview}
                onAnalyzeAnother={handleAnalyzeAnother}
              />
            </motion.div>
          )}

          {/* How It Works Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <HowItWorks />
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-gray-200 mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center">
            <p className="text-gray-500">
              Built with ❤️ for Animal Welfare | AI-Powered Stray Dog Detection
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}
