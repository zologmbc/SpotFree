
import React from 'react';
import { Step } from '../types';

interface StepCardProps {
  step: Step;
  index: number;
}

const StepCard: React.FC<StepCardProps> = ({ step, index }) => {
  return (
    <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden transition-all hover:shadow-md group">
      <div className="relative aspect-video bg-gray-200 overflow-hidden">
        {step.imageUrl ? (
          <img 
            src={step.imageUrl} 
            alt={step.title} 
            className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
          />
        ) : (
          <div className="w-full h-full flex flex-col items-center justify-center space-y-3">
            <div className="animate-spin rounded-full h-10 w-10 border-b-2 border-blue-600"></div>
            <p className="text-gray-400 text-sm animate-pulse">Generando imagen...</p>
          </div>
        )}
        <div className="absolute top-4 left-4 bg-blue-600 text-white w-10 h-10 rounded-full flex items-center justify-center font-bold text-lg shadow-lg">
          {index + 1}
        </div>
      </div>
      <div className="p-6">
        <div className="flex items-center space-x-3 mb-3">
          <i className={`fas ${step.icon} text-blue-600 text-xl`}></i>
          <h3 className="text-xl font-bold text-gray-900">{step.title}</h3>
        </div>
        <p className="text-gray-600 leading-relaxed">
          {step.description}
        </p>
      </div>
    </div>
  );
};

export default StepCard;
