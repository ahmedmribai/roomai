"use client";

import React, { useEffect, useState } from 'react';
import { trackPerformance } from '../utils/analytics';

interface PerformanceMetrics {
  fps: number;
  memoryUsage: number;
  loadTime: number;
  renderTime: number;
  networkLatency: number;
}

interface PerformanceMonitorProps {
  showMetrics?: boolean;
  onMetricsUpdate?: (metrics: PerformanceMetrics) => void;
}

export default function PerformanceMonitor({ 
  showMetrics = false, 
  onMetricsUpdate 
}: PerformanceMonitorProps) {
  const [metrics, setMetrics] = useState<PerformanceMetrics>({
    fps: 0,
    memoryUsage: 0,
    loadTime: 0,
    renderTime: 0,
    networkLatency: 0
  });
  
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    let animationId: number;
    let lastTime = performance.now();
    let frameCount = 0;

    // FPS monitoring
    function measureFPS() {
      const currentTime = performance.now();
      frameCount++;
      
      if (currentTime - lastTime >= 1000) {
        const fps = Math.round((frameCount * 1000) / (currentTime - lastTime));
        setMetrics(prev => ({ ...prev, fps }));
        
        if (fps < 30) {
          trackPerformance('low_fps', fps, 'fps');
        }
        
        frameCount = 0;
        lastTime = currentTime;
      }
      
      animationId = requestAnimationFrame(measureFPS);
    }

    // Memory usage monitoring
    function measureMemory() {
      if ('memory' in performance) {
        const memory = (performance as any).memory;
        const memoryUsage = Math.round(memory.usedJSHeapSize / (1024 * 1024)); // MB
        setMetrics(prev => ({ ...prev, memoryUsage }));
        
        if (memoryUsage > 100) { // Alert if over 100MB
          trackPerformance('high_memory_usage', memoryUsage, 'MB');
        }
      }
    }

    // Network latency monitoring
    async function measureNetworkLatency() {
      try {
        const start = performance.now();
        await fetch('/api/ping', { method: 'HEAD' });
        const latency = performance.now() - start;
        
        setMetrics(prev => ({ ...prev, networkLatency: Math.round(latency) }));
        
        if (latency > 1000) {
          trackPerformance('high_network_latency', latency, 'ms');
        }
      } catch (error) {
        // Silently fail for network monitoring
      }
    }

    // Page load time
    function measureLoadTime() {
      if ('navigation' in performance) {
        const navigation = performance.getEntriesByType('navigation')[0] as PerformanceNavigationTiming;
        const loadTime = navigation.loadEventEnd - navigation.fetchStart;
        
        setMetrics(prev => ({ ...prev, loadTime: Math.round(loadTime) }));
        trackPerformance('page_load_time', loadTime, 'ms');
      }
    }

    // Render time monitoring
    function measureRenderTime() {
      const observer = new PerformanceObserver((list) => {
        for (const entry of list.getEntries()) {
          if (entry.entryType === 'measure') {
            const renderTime = entry.duration;
            setMetrics(prev => ({ ...prev, renderTime: Math.round(renderTime) }));
            
            if (renderTime > 16) { // 60fps = ~16ms per frame
              trackPerformance('slow_render', renderTime, 'ms');
            }
          }
        }
      });
      
      observer.observe({ entryTypes: ['measure'] });
      
      return () => observer.disconnect();
    }

    // Start monitoring
    measureFPS();
    measureLoadTime();
    const renderObserver = measureRenderTime();
    
    const memoryInterval = setInterval(measureMemory, 5000);
    const networkInterval = setInterval(measureNetworkLatency, 10000);

    // Cleanup
    return () => {
      cancelAnimationFrame(animationId);
      clearInterval(memoryInterval);
      clearInterval(networkInterval);
      renderObserver();
    };
  }, []);

  useEffect(() => {
    if (onMetricsUpdate) {
      onMetricsUpdate(metrics);
    }
  }, [metrics, onMetricsUpdate]);

  // Keyboard shortcut to toggle visibility (Ctrl/Cmd + Shift + P)
  useEffect(() => {
    function handleKeydown(e: KeyboardEvent) {
      if ((e.ctrlKey || e.metaKey) && e.shiftKey && e.key === 'P') {
        e.preventDefault();
        setIsVisible(prev => !prev);
      }
    }

    window.addEventListener('keydown', handleKeydown);
    return () => window.removeEventListener('keydown', handleKeydown);
  }, []);

  if (!showMetrics && !isVisible) return null;

  const getStatusColor = (metric: string, value: number) => {
    switch (metric) {
      case 'fps':
        if (value >= 55) return 'text-green-500';
        if (value >= 30) return 'text-yellow-500';
        return 'text-red-500';
      case 'memory':
        if (value < 50) return 'text-green-500';
        if (value < 100) return 'text-yellow-500';
        return 'text-red-500';
      case 'latency':
        if (value < 200) return 'text-green-500';
        if (value < 500) return 'text-yellow-500';
        return 'text-red-500';
      default:
        return 'text-gray-500';
    }
  };

  return (
    <div className="fixed top-4 right-4 z-50 bg-black bg-opacity-75 text-white p-4 rounded-lg font-mono text-xs backdrop-blur">
      <div className="flex items-center justify-between mb-2">
        <h3 className="font-semibold">Performance Monitor</h3>
        <button
          onClick={() => setIsVisible(false)}
          className="text-gray-400 hover:text-white ml-2"
          aria-label="Close performance monitor"
        >
          ×
        </button>
      </div>
      
      <div className="space-y-1">
        <div className="flex justify-between">
          <span>FPS:</span>
          <span className={getStatusColor('fps', metrics.fps)}>
            {metrics.fps}
          </span>
        </div>
        
        <div className="flex justify-between">
          <span>Memory:</span>
          <span className={getStatusColor('memory', metrics.memoryUsage)}>
            {metrics.memoryUsage}MB
          </span>
        </div>
        
        <div className="flex justify-between">
          <span>Load Time:</span>
          <span className="text-gray-300">
            {metrics.loadTime}ms
          </span>
        </div>
        
        <div className="flex justify-between">
          <span>Render:</span>
          <span className="text-gray-300">
            {metrics.renderTime}ms
          </span>
        </div>
        
        <div className="flex justify-between">
          <span>Latency:</span>
          <span className={getStatusColor('latency', metrics.networkLatency)}>
            {metrics.networkLatency}ms
          </span>
        </div>
      </div>
      
      <div className="mt-2 pt-2 border-t border-gray-600">
        <div className="text-xs text-gray-400">
          Press Ctrl+Shift+P to toggle
        </div>
      </div>
    </div>
  );
}

// Web Vitals monitoring
export function initWebVitals() {
  if ('web-vital' in window) {
    return;
  }

  // Core Web Vitals
  const observer = new PerformanceObserver((list) => {
    for (const entry of list.getEntries()) {
      // Track various performance metrics
      switch (entry.entryType) {
        case 'largest-contentful-paint':
          trackPerformance('lcp', entry.startTime, 'ms');
          break;
        case 'first-input':
          trackPerformance('fid', (entry as any).processingStart - entry.startTime, 'ms');
          break;
        case 'layout-shift':
          if (!(entry as any).hadRecentInput) {
            trackPerformance('cls', (entry as any).value * 1000, 'score');
          }
          break;
      }
    }
  });

  // Observe different performance entry types
  try {
    observer.observe({ entryTypes: ['largest-contentful-paint', 'first-input', 'layout-shift'] });
  } catch (e) {
    // Fallback for browsers that don't support all entry types
    console.warn('Some performance monitoring features not supported');
  }

  // Mark as initialized
  (window as any)['web-vital'] = true;
}

// Performance optimization suggestions
export const getPerformanceSuggestions = (metrics: PerformanceMetrics): string[] => {
  const suggestions: string[] = [];
  
  if (metrics.fps < 30) {
    suggestions.push('Consider reducing animations or complex visual effects');
  }
  
  if (metrics.memoryUsage > 100) {
    suggestions.push('Clear unused images and data to reduce memory usage');
  }
  
  if (metrics.networkLatency > 500) {
    suggestions.push('Consider enabling caching or using a CDN');
  }
  
  if (metrics.loadTime > 3000) {
    suggestions.push('Optimize images and enable compression to improve load times');
  }
  
  if (metrics.renderTime > 16) {
    suggestions.push('Optimize rendering performance by reducing DOM complexity');
  }
  
  return suggestions;
};
