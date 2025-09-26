'use client';

import { useState } from 'react';
import { motion } from 'framer-motion';
import { 
  Save, 
  RotateCcw, 
  Edit3, 
  CheckCircle, 
  AlertTriangle, 
  Heart,
  Tag,
  Palette,
  TrendingUp
} from 'lucide-react';
import { ClassificationResult, CorrectionData } from '@/types';
import { cn, getConditionBadgeClass, getTypeBadgeClass, formatConfidence, getConfidenceColor } from '@/lib/utils';
import CorrectionModal from './CorrectionModal';

interface ClassificationResultsProps {
  result: ClassificationResult;
  imagePreview: string;
  onAnalyzeAnother: () => void;
}

export default function ClassificationResults({ result, imagePreview, onAnalyzeAnother }: ClassificationResultsProps) {
  const [showCorrectionModal, setShowCorrectionModal] = useState(false);
  const [correctedResult, setCorrectedResult] = useState<ClassificationResult | null>(null);

  const currentResult = correctedResult || result;

  const handleCorrection = (correction: CorrectionData) => {
    const newResult: ClassificationResult = {
      ...currentResult,
      is_stray: correction.is_stray,
      condition: correction.condition,
      breed: correction.breed,
      color: correction.color,
      confidence: 1.0, // High confidence for manual corrections
    };
    setCorrectedResult(newResult);
    setShowCorrectionModal(false);
  };

  const getConditionIcon = (condition: string) => {
    switch (condition) {
      case 'healthy':
        return <CheckCircle className="w-5 h-5 text-success-600" />;
      case 'injured':
        return <AlertTriangle className="w-5 h-5 text-danger-600" />;
      case 'sick':
        return <Heart className="w-5 h-5 text-warning-600" />;
      default:
        return <CheckCircle className="w-5 h-5 text-gray-600" />;
    }
  };

  return (
    <>
      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="card"
      >
        <div className="card-header">
          <h3 className="text-lg font-semibold text-gray-900 flex items-center">
            <TrendingUp className="w-5 h-5 mr-2" />
            Analysis Results
          </h3>
        </div>
        <div className="card-body">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
            {/* Image Preview */}
            <div className="space-y-4">
              <h4 className="text-md font-medium text-gray-900">Image Preview</h4>
              <div className="relative">
                <img
                  src={imagePreview}
                  alt="Analyzed dog"
                  className="w-full h-64 object-cover rounded-lg shadow-sm"
                />
                {correctedResult && (
                  <div className="absolute top-2 right-2">
                    <span className="bg-success-100 text-success-800 text-xs px-2 py-1 rounded-full">
                      Corrected
                    </span>
                  </div>
                )}
              </div>
            </div>

            {/* Classification Results */}
            <div className="space-y-6">
              {/* Dog Type */}
              <div className="space-y-2">
                <h4 className="text-md font-medium text-gray-900">Classification</h4>
                <div className="flex items-center space-x-3">
                  <span className={cn('badge', getTypeBadgeClass(currentResult.is_stray))}>
                    {currentResult.is_stray ? 'Stray Dog' : 'Pet Dog'}
                  </span>
                  <span className={cn('badge', getConditionBadgeClass(currentResult.condition))}>
                    {getConditionIcon(currentResult.condition)}
                    <span className="ml-1 capitalize">{currentResult.condition}</span>
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <span className="text-sm text-gray-600">Confidence:</span>
                  <span className={cn('text-sm font-medium', getConfidenceColor(currentResult.confidence))}>
                    {formatConfidence(currentResult.confidence)}
                  </span>
                </div>
              </div>

              {/* Breed and Color */}
              <div className="space-y-4">
                <h4 className="text-md font-medium text-gray-900">Features</h4>
                <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                  <div className="flex items-center space-x-2">
                    <Tag className="w-4 h-4 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-600">Breed</p>
                      <p className="font-medium text-gray-900">{currentResult.breed}</p>
                    </div>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Palette className="w-4 h-4 text-gray-500" />
                    <div>
                      <p className="text-sm text-gray-600">Color</p>
                      <p className="font-medium text-gray-900">{currentResult.color}</p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex flex-wrap gap-3 pt-4">
                <button
                  onClick={() => setShowCorrectionModal(true)}
                  className="btn-warning flex items-center"
                >
                  <Edit3 className="w-4 h-4 mr-2" />
                  Correct Classification
                </button>
                <button className="btn-success flex items-center">
                  <Save className="w-4 h-4 mr-2" />
                  Save Record
                </button>
                <button
                  onClick={onAnalyzeAnother}
                  className="btn-secondary flex items-center"
                >
                  <RotateCcw className="w-4 h-4 mr-2" />
                  Analyze Another
                </button>
              </div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Correction Modal */}
      <CorrectionModal
        isOpen={showCorrectionModal}
        onClose={() => setShowCorrectionModal(false)}
        onCorrection={handleCorrection}
        currentResult={currentResult}
      />
    </>
  );
}
