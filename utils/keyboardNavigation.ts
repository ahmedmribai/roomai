/**
 * Keyboard navigation utilities for better accessibility
 */

export interface KeyboardNavigationOptions {
  onEnter?: () => void;
  onEscape?: () => void;
  onArrowUp?: () => void;
  onArrowDown?: () => void;
  onArrowLeft?: () => void;
  onArrowRight?: () => void;
  onTab?: () => void;
  onShiftTab?: () => void;
}

/**
 * Handle keyboard events for navigation
 */
export function handleKeyboardNavigation(
  event: KeyboardEvent,
  options: KeyboardNavigationOptions
): boolean {
  let handled = false;

  switch (event.key) {
    case 'Enter':
      if (options.onEnter) {
        options.onEnter();
        handled = true;
      }
      break;
    case 'Escape':
      if (options.onEscape) {
        options.onEscape();
        handled = true;
      }
      break;
    case 'ArrowUp':
      if (options.onArrowUp) {
        options.onArrowUp();
        handled = true;
      }
      break;
    case 'ArrowDown':
      if (options.onArrowDown) {
        options.onArrowDown();
        handled = true;
      }
      break;
    case 'ArrowLeft':
      if (options.onArrowLeft) {
        options.onArrowLeft();
        handled = true;
      }
      break;
    case 'ArrowRight':
      if (options.onArrowRight) {
        options.onArrowRight();
        handled = true;
      }
      break;
    case 'Tab':
      if (event.shiftKey && options.onShiftTab) {
        options.onShiftTab();
        handled = true;
      } else if (options.onTab) {
        options.onTab();
        handled = true;
      }
      break;
  }

  if (handled) {
    event.preventDefault();
  }

  return handled;
}

/**
 * Create a keyboard event listener for React components
 */
export function useKeyboardNavigation(options: KeyboardNavigationOptions) {
  return (event: React.KeyboardEvent) => {
    handleKeyboardNavigation(event.nativeEvent, options);
  };
}

/**
 * Trap focus within a container element
 */
export function trapFocus(container: HTMLElement): () => void {
  const focusableElements = container.querySelectorAll(
    'button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])'
  );
  
  const firstElement = focusableElements[0] as HTMLElement;
  const lastElement = focusableElements[focusableElements.length - 1] as HTMLElement;

  function handleTabKey(e: KeyboardEvent) {
    if (e.key !== 'Tab') return;

    if (e.shiftKey) {
      if (document.activeElement === firstElement) {
        lastElement.focus();
        e.preventDefault();
      }
    } else {
      if (document.activeElement === lastElement) {
        firstElement.focus();
        e.preventDefault();
      }
    }
  }

  function handleEscapeKey(e: KeyboardEvent) {
    if (e.key === 'Escape') {
      const closeButton = container.querySelector('[data-close]') as HTMLElement;
      if (closeButton) {
        closeButton.click();
      }
    }
  }

  container.addEventListener('keydown', handleTabKey);
  container.addEventListener('keydown', handleEscapeKey);

  // Focus the first element
  if (firstElement) {
    firstElement.focus();
  }

  // Return cleanup function
  return () => {
    container.removeEventListener('keydown', handleTabKey);
    container.removeEventListener('keydown', handleEscapeKey);
  };
}

/**
 * Announce content to screen readers
 */
export function announceToScreenReader(message: string, priority: 'polite' | 'assertive' = 'polite') {
  const announcement = document.createElement('div');
  announcement.setAttribute('aria-live', priority);
  announcement.setAttribute('aria-atomic', 'true');
  announcement.setAttribute('class', 'sr-only');
  announcement.textContent = message;
  
  document.body.appendChild(announcement);
  
  // Remove after announcement
  setTimeout(() => {
    document.body.removeChild(announcement);
  }, 1000);
}

/**
 * Skip link functionality
 */
export function createSkipLink(targetId: string, text: string = 'Skip to main content'): HTMLElement {
  const skipLink = document.createElement('a');
  skipLink.href = `#${targetId}`;
  skipLink.textContent = text;
  skipLink.className = 'sr-only focus:not-sr-only focus:absolute focus:top-0 focus:left-0 bg-blue-600 text-white p-2 z-50';
  
  skipLink.addEventListener('click', (e) => {
    e.preventDefault();
    const target = document.getElementById(targetId);
    if (target) {
      target.focus();
      target.scrollIntoView();
    }
  });
  
  return skipLink;
}

/**
 * Check if element is focusable
 */
export function isFocusable(element: HTMLElement): boolean {
  const focusableSelectors = [
    'button:not([disabled])',
    'input:not([disabled])',
    'textarea:not([disabled])',
    'select:not([disabled])',
    'a[href]',
    '[tabindex]:not([tabindex="-1"])',
  ];
  
  return focusableSelectors.some(selector => element.matches(selector)) &&
         !element.hasAttribute('hidden') &&
         element.offsetParent !== null;
}

/**
 * Get next/previous focusable element
 */
export function getNextFocusableElement(
  currentElement: HTMLElement, 
  direction: 'next' | 'previous' = 'next'
): HTMLElement | null {
  const allFocusable = Array.from(
    document.querySelectorAll('button, [href], input, select, textarea, [tabindex]:not([tabindex="-1"])')
  ).filter(el => isFocusable(el as HTMLElement)) as HTMLElement[];
  
  const currentIndex = allFocusable.indexOf(currentElement);
  
  if (currentIndex === -1) return null;
  
  const nextIndex = direction === 'next' 
    ? (currentIndex + 1) % allFocusable.length
    : (currentIndex - 1 + allFocusable.length) % allFocusable.length;
    
  return allFocusable[nextIndex];
}
