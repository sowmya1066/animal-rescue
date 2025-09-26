'use client';

import { motion } from 'framer-motion';
import { Upload, Brain, Tags, BarChart3 } from 'lucide-react';

const steps = [
  {
    icon: Upload,
    title: 'Upload Image',
    description: 'Upload a clear photo of a dog for analysis',
    color: 'text-primary-600',
    bgColor: 'bg-primary-100',
  },
  {
    icon: Brain,
    title: 'AI Analysis',
    description: 'Our AI model analyzes the image to detect dog features',
    color: 'text-success-600',
    bgColor: 'bg-success-100',
  },
  {
    icon: Tags,
    title: 'Classification',
    description: 'Dog is classified as stray/pet and condition assessed',
    color: 'text-warning-600',
    bgColor: 'bg-warning-100',
  },
  {
    icon: BarChart3,
    title: 'Data Collection',
    description: 'Results are stored for NGO and municipal use',
    color: 'text-danger-600',
    bgColor: 'bg-danger-100',
  },
];

export default function HowItWorks() {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-8">
      <div className="text-center mb-12">
        <h3 className="text-3xl font-bold text-gray-900 mb-4">How It Works</h3>
        <p className="text-lg text-gray-600">
          Our AI-powered system makes stray dog detection simple and accurate
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
        {steps.map((step, index) => (
          <motion.div
            key={step.title}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: index * 0.1 }}
            className="text-center group"
          >
            <div className="relative mb-6">
              <div className={`w-16 h-16 ${step.bgColor} rounded-full flex items-center justify-center mx-auto group-hover:scale-110 transition-transform duration-300`}>
                <step.icon className={`w-8 h-8 ${step.color}`} />
              </div>
              <div className="absolute -top-2 -right-2 w-8 h-8 bg-primary-600 text-white rounded-full flex items-center justify-center text-sm font-bold">
                {index + 1}
              </div>
            </div>
            <h4 className="text-xl font-semibold text-gray-900 mb-3">
              {step.title}
            </h4>
            <p className="text-gray-600 leading-relaxed">
              {step.description}
            </p>
          </motion.div>
        ))}
      </div>

      {/* Additional Info */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.6, delay: 0.5 }}
        className="mt-12 bg-gray-50 rounded-lg p-6"
      >
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="text-center">
            <div className="text-2xl font-bold text-primary-600 mb-2">20+</div>
            <div className="text-sm text-gray-600">Dog Breeds Detected</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-success-600 mb-2">95%</div>
            <div className="text-sm text-gray-600">Accuracy Rate</div>
          </div>
          <div className="text-center">
            <div className="text-2xl font-bold text-warning-600 mb-2">24/7</div>
            <div className="text-sm text-gray-600">Available</div>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
