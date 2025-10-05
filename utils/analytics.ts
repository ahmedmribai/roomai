/**
 * Analytics and user behavior tracking utilities
 */

interface AnalyticsEvent {
  action: string;
  category: string;
  label?: string;
  value?: number;
  properties?: Record<string, any>;
}

class Analytics {
  private userId: string | null = null;
  private sessionId: string;

  constructor() {
    this.sessionId = this.generateSessionId();
    this.loadUserId();
  }

  private generateSessionId(): string {
    return Date.now().toString(36) + Math.random().toString(36).substr(2);
  }

  private loadUserId(): void {
    if (typeof window !== 'undefined') {
      let userId = localStorage.getItem('roomai-user-id');
      if (!userId) {
        userId = this.generateUserId();
        localStorage.setItem('roomai-user-id', userId);
      }
      this.userId = userId;
    }
  }

  private generateUserId(): string {
    return 'user_' + Date.now().toString(36) + '_' + Math.random().toString(36).substr(2);
  }

  /**
   * Track user events for analytics
   */
  track(event: AnalyticsEvent): void {
    if (typeof window === 'undefined') return;

    const eventData = {
      ...event,
      timestamp: new Date().toISOString(),
      userId: this.userId,
      sessionId: this.sessionId,
      url: window.location.href,
      userAgent: navigator.userAgent,
      viewport: {
        width: window.innerWidth,
        height: window.innerHeight
      }
    };

    // Store events locally for debugging/analytics
    this.storeEventLocally(eventData);

    // In a production environment, you would send this to your analytics service
    console.log('Analytics Event:', eventData);

    // Example: Send to Google Analytics 4
    if (typeof gtag !== 'undefined') {
      gtag('event', event.action, {
        event_category: event.category,
        event_label: event.label,
        value: event.value,
        custom_parameters: event.properties
      });
    }
  }

  private storeEventLocally(eventData: any): void {
    try {
      const events = JSON.parse(localStorage.getItem('roomai-analytics') || '[]');
      events.push(eventData);
      
      // Keep only last 100 events to prevent storage bloat
      const trimmedEvents = events.slice(-100);
      localStorage.setItem('roomai-analytics', JSON.stringify(trimmedEvents));
    } catch (error) {
      console.warn('Failed to store analytics event locally:', error);
    }
  }

  /**
   * Track room generation events
   */
  trackRoomGeneration(roomType: string, theme: string, processingTime?: number): void {
    this.track({
      action: 'room_generated',
      category: 'generation',
      label: `${roomType}_${theme}`,
      value: processingTime,
      properties: {
        roomType,
        theme,
        processingTimeMs: processingTime
      }
    });
  }

  /**
   * Track user interactions
   */
  trackInteraction(element: string, action: string): void {
    this.track({
      action: action,
      category: 'interaction',
      label: element,
      properties: {
        element
      }
    });
  }

  /**
   * Track errors
   */
  trackError(error: string, context?: string): void {
    this.track({
      action: 'error_occurred',
      category: 'error',
      label: context || 'unknown',
      properties: {
        error,
        context
      }
    });
  }

  /**
   * Track performance metrics
   */
  trackPerformance(metric: string, value: number, unit: string = 'ms'): void {
    this.track({
      action: 'performance_metric',
      category: 'performance',
      label: metric,
      value: value,
      properties: {
        metric,
        unit
      }
    });
  }

  /**
   * Track feature usage
   */
  trackFeatureUsage(feature: string, data?: Record<string, any>): void {
    this.track({
      action: 'feature_used',
      category: 'feature',
      label: feature,
      properties: {
        feature,
        ...data
      }
    });
  }

  /**
   * Get analytics summary for debugging
   */
  getAnalyticsSummary(): any {
    if (typeof window === 'undefined') return null;

    try {
      const events = JSON.parse(localStorage.getItem('roomai-analytics') || '[]');
      const summary = {
        totalEvents: events.length,
        userId: this.userId,
        sessionId: this.sessionId,
        sessionStart: events[0]?.timestamp,
        lastEvent: events[events.length - 1]?.timestamp,
        eventsByCategory: events.reduce((acc: any, event: any) => {
          acc[event.category] = (acc[event.category] || 0) + 1;
          return acc;
        }, {}),
        recentEvents: events.slice(-10)
      };
      return summary;
    } catch (error) {
      console.warn('Failed to get analytics summary:', error);
      return null;
    }
  }
}

// Export singleton instance
export const analytics = new Analytics();

// Convenience functions
export const trackRoomGeneration = (roomType: string, theme: string, processingTime?: number) => {
  analytics.trackRoomGeneration(roomType, theme, processingTime);
};

export const trackInteraction = (element: string, action: string) => {
  analytics.trackInteraction(element, action);
};

export const trackError = (error: string, context?: string) => {
  analytics.trackError(error, context);
};

export const trackPerformance = (metric: string, value: number, unit?: string) => {
  analytics.trackPerformance(metric, value, unit);
};

export const trackFeatureUsage = (feature: string, data?: Record<string, any>) => {
  analytics.trackFeatureUsage(feature, data);
};

// Performance tracking helpers
export const measurePerformance = <T>(
  name: string,
  fn: () => Promise<T>
): Promise<T> => {
  const start = performance.now();
  return fn().then(
    (result) => {
      const duration = performance.now() - start;
      trackPerformance(name, duration);
      return result;
    },
    (error) => {
      const duration = performance.now() - start;
      trackPerformance(name, duration);
      trackError(error.message || 'Unknown error', name);
      throw error;
    }
  );
};

declare global {
  function gtag(...args: any[]): void;
}
