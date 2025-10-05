import React from 'react';

interface ProgressIndicatorProps {
  currentStep: number;
  totalSteps: number;
  stepLabels: string[];
  estimatedTime?: number;
  className?: string;
}

export default function ProgressIndicator({ 
  currentStep, 
  totalSteps, 
  stepLabels, 
  estimatedTime,
  className = '' 
}: ProgressIndicatorProps) {
  const progress = (currentStep / totalSteps) * 100;

  return (
    <div className={`w-full max-w-md mx-auto ${className}`}>
      {/* Progress Bar */}
      <div className="w-full bg-gray-700 rounded-full h-2 mb-4">
        <div 
          className="bg-blue-600 h-2 rounded-full transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>

      {/* Step Indicators */}
      <div className="flex justify-between mb-4">
        {stepLabels.map((label, index) => (
          <div key={index} className="flex flex-col items-center">
            <div 
              className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-medium transition-colors duration-300 ${
                index < currentStep 
                  ? 'bg-blue-600 text-white' 
                  : index === currentStep 
                  ? 'bg-blue-500 text-white ring-2 ring-blue-300' 
                  : 'bg-gray-600 text-gray-400'
              }`}
            >
              {index < currentStep ? '✓' : index + 1}
            </div>
            <span className={`text-xs mt-1 text-center ${
              index <= currentStep ? 'text-gray-200' : 'text-gray-500'
            }`}>
              {label}
            </span>
          </div>
        ))}
      </div>

      {/* Current Step Info */}
      <div className="text-center">
        <p className="text-sm text-gray-300 mb-1">
          {stepLabels[currentStep] || 'Processing...'}
        </p>
        {estimatedTime && (
          <p className="text-xs text-gray-400">
            Estimated time remaining: {estimatedTime}s
          </p>
        )}
      </div>
    </div>
  );
}

// Pulse animation for loading
export function LoadingPulse({ className = '' }: { className?: string }) {
  return (
    <div className={`flex space-x-1 justify-center ${className}`}>
      {[0, 1, 2].map((i) => (
        <div
          key={i}
          className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"
          style={{
            animationDelay: `${i * 0.2}s`,
            animationDuration: '1s'
          }}
        />
      ))}
    </div>
  );
}
