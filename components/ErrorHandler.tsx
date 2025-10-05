import React from 'react';

interface ErrorHandlerProps {
  error: string | null;
  onRetry?: () => void;
  onDismiss?: () => void;
  suggestions?: string[];
  className?: string;
}

export default function ErrorHandler({ 
  error, 
  onRetry, 
  onDismiss, 
  suggestions = [],
  className = '' 
}: ErrorHandlerProps) {
  if (!error) return null;

  const getErrorIcon = () => {
    if (error.toLowerCase().includes('network')) return '🌐';
    if (error.toLowerCase().includes('upload')) return '📁';
    if (error.toLowerCase().includes('processing')) return '⚙️';
    return '⚠️';
  };

  const getErrorType = () => {
    if (error.toLowerCase().includes('network')) return 'Network Error';
    if (error.toLowerCase().includes('upload')) return 'Upload Error';
    if (error.toLowerCase().includes('processing')) return 'Processing Error';
    if (error.toLowerCase().includes('rate limit')) return 'Rate Limited';
    return 'Error';
  };

  const getDefaultSuggestions = () => {
    const errorLower = error.toLowerCase();
    if (errorLower.includes('network')) {
      return ['Check your internet connection', 'Try again in a moment'];
    }
    if (errorLower.includes('upload')) {
      return ['Ensure image is under 10MB', 'Use JPEG or PNG format', 'Try a different image'];
    }
    if (errorLower.includes('rate limit')) {
      return ['Please wait a moment before trying again', 'Consider upgrading for faster processing'];
    }
    return ['Try refreshing the page', 'Contact support if issue persists'];
  };

  const displaySuggestions = suggestions.length > 0 ? suggestions : getDefaultSuggestions();

  return (
    <div className={`bg-red-50 border-l-4 border-red-400 rounded-lg p-4 ${className}`}>
      <div className="flex items-start">
        <div className="flex-shrink-0">
          <span className="text-2xl" role="img" aria-label="error">
            {getErrorIcon()}
          </span>
        </div>
        
        <div className="ml-3 flex-1">
          <h3 className="text-red-800 font-medium text-sm">
            {getErrorType()}
          </h3>
          
          <p className="text-red-700 text-sm mt-1">
            {error}
          </p>
          
          {displaySuggestions.length > 0 && (
            <div className="mt-2">
              <h4 className="text-red-800 font-medium text-xs mb-1">
                Suggestions:
              </h4>
              <ul className="text-red-700 text-xs space-y-1">
                {displaySuggestions.map((suggestion, index) => (
                  <li key={index} className="flex items-start">
                    <span className="mr-2">•</span>
                    <span>{suggestion}</span>
                  </li>
                ))}
              </ul>
            </div>
          )}
          
          <div className="flex space-x-2 mt-3">
            {onRetry && (
              <button
                onClick={onRetry}
                className="bg-red-600 text-white px-3 py-1 rounded text-xs hover:bg-red-700 transition-colors duration-200"
              >
                Try Again
              </button>
            )}
            {onDismiss && (
              <button
                onClick={onDismiss}
                className="bg-gray-300 text-gray-700 px-3 py-1 rounded text-xs hover:bg-gray-400 transition-colors duration-200"
              >
                Dismiss
              </button>
            )}
          </div>
        </div>
        
        {onDismiss && (
          <div className="flex-shrink-0 ml-2">
            <button
              onClick={onDismiss}
              className="text-red-400 hover:text-red-600 transition-colors duration-200"
              aria-label="Dismiss error"
            >
              <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
              </svg>
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
