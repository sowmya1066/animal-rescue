'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { X, Check } from 'lucide-react';
import { ClassificationResult, CorrectionData } from '@/types';

interface CorrectionModalProps {
  isOpen: boolean;
  onClose: () => void;
  onCorrection: (correction: CorrectionData) => void;
  currentResult: ClassificationResult;
}

export default function CorrectionModal({ isOpen, onClose, onCorrection, currentResult }: CorrectionModalProps) {
  const [formData, setFormData] = useState<CorrectionData>({
    is_stray: currentResult.is_stray,
    condition: currentResult.condition,
    breed: currentResult.breed,
    color: currentResult.color,
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onCorrection(formData);
  };

  const handleChange = (field: keyof CorrectionData, value: string | boolean) => {
    setFormData(prev => ({
      ...prev,
      [field]: value,
    }));
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <div className="fixed inset-0 z-50 overflow-y-auto">
          <div className="flex min-h-full items-center justify-center p-4">
            {/* Backdrop */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black bg-opacity-50"
              onClick={onClose}
            />

            {/* Modal */}
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              className="relative bg-white rounded-xl shadow-xl max-w-md w-full"
            >
              <div className="flex items-center justify-between p-6 border-b border-gray-200">
                <h3 className="text-lg font-semibold text-gray-900">
                  Correct Classification
                </h3>
                <button
                  onClick={onClose}
                  className="text-gray-400 hover:text-gray-600 transition-colors"
                >
                  <X className="w-5 h-5" />
                </button>
              </div>

              <form onSubmit={handleSubmit} className="p-6 space-y-4">
                {/* Dog Type */}
                <div>
                  <label className="form-label">Dog Type</label>
                  <select
                    value={formData.is_stray ? 'stray' : 'pet'}
                    onChange={(e) => handleChange('is_stray', e.target.value === 'stray')}
                    className="form-input"
                  >
                    <option value="pet">Pet Dog</option>
                    <option value="stray">Stray Dog</option>
                  </select>
                </div>

                {/* Condition */}
                <div>
                  <label className="form-label">Condition</label>
                  <select
                    value={formData.condition}
                    onChange={(e) => handleChange('condition', e.target.value as 'healthy' | 'injured' | 'sick')}
                    className="form-input"
                  >
                    <option value="healthy">Healthy</option>
                    <option value="injured">Injured</option>
                    <option value="sick">Sick</option>
                  </select>
                </div>

                {/* Breed */}
                <div>
                  <label className="form-label">Breed</label>
                  <input
                    type="text"
                    value={formData.breed}
                    onChange={(e) => handleChange('breed', e.target.value)}
                    className="form-input"
                    placeholder="Enter breed"
                  />
                </div>

                {/* Color */}
                <div>
                  <label className="form-label">Color</label>
                  <input
                    type="text"
                    value={formData.color}
                    onChange={(e) => handleChange('color', e.target.value)}
                    className="form-input"
                    placeholder="Enter color"
                  />
                </div>

                {/* Action Buttons */}
                <div className="flex justify-end space-x-3 pt-4">
                  <button
                    type="button"
                    onClick={onClose}
                    className="btn-secondary"
                  >
                    Cancel
                  </button>
                  <button
                    type="submit"
                    className="btn-primary flex items-center"
                  >
                    <Check className="w-4 h-4 mr-2" />
                    Apply Correction
                  </button>
                </div>
              </form>
            </motion.div>
          </div>
        </div>
      )}
    </AnimatePresence>
  );
}
