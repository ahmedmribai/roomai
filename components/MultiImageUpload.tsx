"use client";

import React, { useState, useCallback } from 'react';
import Image from 'next/image';
import { compressImage, validateImage } from '../utils/imageOptimization';
import { trackFeatureUsage } from '../utils/analytics';

interface ImageFile {
  id: string;
  file: File;
  url: string;
  thumbnail: string;
  name: string;
  processing: boolean;
  processed?: boolean;
  generatedUrl?: string;
}

interface MultiImageUploadProps {
  onImagesProcessed: (images: ImageFile[]) => void;
  maxImages?: number;
  className?: string;
}

export default function MultiImageUpload({ 
  onImagesProcessed, 
  maxImages = 5,
  className = '' 
}: MultiImageUploadProps) {
  const [images, setImages] = useState<ImageFile[]>([]);
  const [dragOver, setDragOver] = useState(false);
  const [processingCount, setProcessingCount] = useState(0);

  const processImage = useCallback(async (file: File): Promise<ImageFile> => {
    const validation = validateImage(file);
    if (!validation.isValid) {
      throw new Error(validation.error);
    }

    const compressedFile = await compressImage(file, {
      maxWidth: 1920,
      maxHeight: 1920,
      quality: 0.85
    });

    const url = URL.createObjectURL(compressedFile);
    const thumbnail = URL.createObjectURL(await compressImage(file, {
      maxWidth: 200,
      maxHeight: 200,
      quality: 0.7
    }));

    return {
      id: `img_${Date.now()}_${Math.random().toString(36).substr(2, 9)}`,
      file: compressedFile,
      url,
      thumbnail,
      name: file.name,
      processing: false,
      processed: false
    };
  }, []);

  const handleFiles = useCallback(async (fileList: FileList) => {
    trackFeatureUsage('multi_image_upload', { fileCount: fileList.length });
    
    const newFiles = Array.from(fileList).slice(0, maxImages - images.length);
    
    setProcessingCount(newFiles.length);
    
    try {
      const processedImages = await Promise.all(
        newFiles.map(file => processImage(file))
      );
      
      setImages(prev => [...prev, ...processedImages]);
      onImagesProcessed([...images, ...processedImages]);
    } catch (error) {
      console.error('Error processing images:', error);
      alert('Error processing one or more images');
    } finally {
      setProcessingCount(0);
    }
  }, [images, maxImages, processImage, onImagesProcessed]);

  const handleDrop = useCallback((e: React.DragEvent) => {
    e.preventDefault();
    setDragOver(false);
    
    const files = e.dataTransfer.files;
    if (files.length > 0) {
      handleFiles(files);
    }
  }, [handleFiles]);

  const handleFileInput = useCallback((e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (files) {
      handleFiles(files);
    }
    // Reset input
    e.target.value = '';
  }, [handleFiles]);

  const removeImage = useCallback((id: string) => {
    setImages(prev => {
      const updated = prev.filter(img => img.id !== id);
      onImagesProcessed(updated);
      return updated;
    });
    trackFeatureUsage('remove_image_from_batch');
  }, [onImagesProcessed]);

  const processAllImages = useCallback(async (theme: string, roomType: string) => {
    trackFeatureUsage('batch_process_images', { 
      imageCount: images.length, 
      theme, 
      roomType 
    });
    
    setImages(prev => prev.map(img => ({ ...img, processing: true })));
    
    // Process images one by one to avoid overwhelming the server
    for (let i = 0; i < images.length; i++) {
      const image = images[i];
      
      try {
        const response = await fetch('/generate', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ 
            imageUrl: image.url, 
            theme, 
            room: roomType 
          }),
        });
        
        const result = await response.json();
        
        if (response.ok) {
          setImages(prev => prev.map(img => 
            img.id === image.id 
              ? { ...img, processing: false, processed: true, generatedUrl: result[1] }
              : img
          ));
        } else {
          throw new Error(result.error || 'Processing failed');
        }
      } catch (error) {
        console.error(`Error processing image ${image.name}:`, error);
        setImages(prev => prev.map(img => 
          img.id === image.id 
            ? { ...img, processing: false, processed: false }
            : img
        ));
      }
      
      // Small delay between requests
      await new Promise(resolve => setTimeout(resolve, 1000));
    }
  }, [images]);

  const canAddMore = images.length < maxImages && processingCount === 0;

  return (
    <div className={`w-full ${className}`}>
      {/* Upload Area */}
      {canAddMore && (
        <div
          className={`border-2 border-dashed rounded-lg p-6 text-center transition-all duration-200 ${
            dragOver
              ? 'border-blue-500 bg-blue-50 dark:bg-blue-900/20'
              : 'border-gray-300 dark:border-gray-600 hover:border-blue-400'
          }`}
          onDragOver={(e) => { e.preventDefault(); setDragOver(true); }}
          onDragLeave={(e) => { e.preventDefault(); setDragOver(false); }}
          onDrop={handleDrop}
        >
          <input
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileInput}
            className="hidden"
            id="multi-file-input"
          />
          
          <label htmlFor="multi-file-input" className="cursor-pointer">
            <svg className="w-12 h-12 text-gray-400 mx-auto mb-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M7 16a4 4 0 01-.88-7.903A5 5 0 1115.9 6L16 6a5 5 0 011 9.9M15 13l-3-3m0 0l-3 3m3-3v12" />
            </svg>
            
            <h3 className="text-lg font-semibold text-gray-700 dark:text-gray-300 mb-2">
              Upload Multiple Room Photos
            </h3>
            
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              Drop up to {maxImages} images here or click to browse
            </p>
            
            <div className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg inline-block transition-colors duration-200">
              Choose Files
            </div>
          </label>
          
          <p className="text-xs text-gray-400 mt-2">
            {images.length} of {maxImages} images selected
          </p>
        </div>
      )}

      {/* Processing Indicator */}
      {processingCount > 0 && (
        <div className="bg-blue-50 dark:bg-blue-900/20 border border-blue-200 dark:border-blue-800 rounded-lg p-4 mt-4">
          <div className="flex items-center">
            <svg className="animate-spin w-5 h-5 text-blue-600 mr-3" fill="none" viewBox="0 0 24 24">
              <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
              <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
            </svg>
            <span className="text-blue-800 dark:text-blue-200">
              Processing {processingCount} image{processingCount !== 1 ? 's' : ''}...
            </span>
          </div>
        </div>
      )}

      {/* Image Grid */}
      {images.length > 0 && (
        <div className="mt-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-800 dark:text-gray-200">
              Selected Images ({images.length})
            </h3>
            {images.length > 0 && (
              <button
                onClick={() => {
                  setImages([]);
                  onImagesProcessed([]);
                }}
                className="text-red-600 hover:text-red-700 text-sm font-medium"
              >
                Clear All
              </button>
            )}
          </div>
          
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
            {images.map((image) => (
              <div key={image.id} className="relative group">
                <div className="aspect-square rounded-lg overflow-hidden bg-gray-100 dark:bg-gray-800">
                  <Image
                    src={image.thumbnail}
                    alt={image.name}
                    width={200}
                    height={200}
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Processing Overlay */}
                  {image.processing && (
                    <div className="absolute inset-0 bg-black bg-opacity-50 flex items-center justify-center">
                      <svg className="animate-spin w-6 h-6 text-white" fill="none" viewBox="0 0 24 24">
                        <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4" />
                        <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z" />
                      </svg>
                    </div>
                  )}
                  
                  {/* Success Overlay */}
                  {image.processed && (
                    <div className="absolute top-2 right-2 bg-green-500 text-white rounded-full p-1">
                      <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                        <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                      </svg>
                    </div>
                  )}
                  
                  {/* Remove Button */}
                  <button
                    onClick={() => removeImage(image.id)}
                    className="absolute top-2 left-2 bg-red-500 text-white rounded-full p-1 opacity-0 group-hover:opacity-100 transition-opacity duration-200"
                    aria-label={`Remove ${image.name}`}
                  >
                    <svg className="w-3 h-3" fill="currentColor" viewBox="0 0 20 20">
                      <path fillRule="evenodd" d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z" clipRule="evenodd" />
                    </svg>
                  </button>
                </div>
                
                <p className="text-xs text-gray-500 dark:text-gray-400 mt-1 truncate" title={image.name}>
                  {image.name}
                </p>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
