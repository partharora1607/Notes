/**
 * ============================================
 * DEBOUNCE vs THROTTLE - Complete Guide
 * ============================================
 * 
 * Debounce and throttle are techniques to limit how often a function executes.
 * They are essential for performance optimization, especially with events.
 */

// ============================================
// 1. DEBOUNCE - BASIC IMPLEMENTATION
// ============================================

/**
 * Debounce: Execute function only after a certain time has passed
 * since it was last invoked. Resets timer on each call.
 * 
 * Use case: Search input, window resize, button clicks
 */

function debounce(func, delay) {
  let timeoutId;
  
  return function(...args) {
    // Clear previous timeout
    clearTimeout(timeoutId);
    
    // Set new timeout
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
}

// Example usage
const debouncedSearch = debounce((query) => {
  console.log('--- Debounce Basic ---');
  console.log('Searching for:', query);
}, 500);

// Simulate rapid calls
console.log('--- Debounce Example ---');
// debouncedSearch('h'); // Cancelled
// debouncedSearch('he'); // Cancelled
// debouncedSearch('hel'); // Cancelled
// debouncedSearch('hell'); // Cancelled
// debouncedSearch('hello'); // Executes after 500ms

// ============================================
// 2. DEBOUNCE - WITH IMMEDIATE OPTION
// ============================================

/**
 * Advanced debounce with immediate execution option
 * - immediate: true - Execute on first call, then debounce
 * - immediate: false - Execute after delay (default)
 */

function debounceAdvanced(func, delay, immediate = false) {
  let timeoutId;
  
  return function(...args) {
    const context = this;
    const callNow = immediate && !timeoutId;
    
    // Clear previous timeout
    clearTimeout(timeoutId);
    
    // Set new timeout
    timeoutId = setTimeout(() => {
      timeoutId = null;
      if (!immediate) {
        func.apply(context, args);
      }
    }, delay);
    
    // Execute immediately if immediate is true
    if (callNow) {
      func.apply(context, args);
    }
  };
}

// Example: Button click (execute immediately, then debounce)
const debouncedClick = debounceAdvanced(() => {
  console.log('\n--- Debounce Advanced ---');
  console.log('Button clicked!');
}, 1000, true);

// ============================================
// 3. THROTTLE - BASIC IMPLEMENTATION
// ============================================

/**
 * Throttle: Execute function at most once per time period.
 * Doesn't reset timer, ensures function executes at regular intervals.
 * 
 * Use case: Scroll events, mouse move, API rate limiting
 */

function throttle(func, delay) {
  let lastExecTime = 0;
  
  return function(...args) {
    const now = Date.now();
    
    if (now - lastExecTime >= delay) {
      lastExecTime = now;
      func.apply(this, args);
    }
  };
}

// Example usage
const throttledScroll = throttle(() => {
  console.log('\n--- Throttle Basic ---');
  console.log('Scroll event');
}, 1000);

// ============================================
// 4. THROTTLE - WITH TRAILING OPTION
// ============================================

/**
 * Advanced throttle with leading and trailing options
 * - leading: Execute on first call (default: true)
 * - trailing: Execute after delay if called during wait (default: true)
 */

function throttleAdvanced(func, delay, options = {}) {
  let timeoutId;
  let lastExecTime = 0;
  const { leading = true, trailing = true } = options;
  
  return function(...args) {
    const context = this;
    const now = Date.now();
    
    // If leading is false and never executed, set lastExecTime to now
    if (!lastExecTime && !leading) {
      lastExecTime = now;
    }
    
    const remaining = delay - (now - lastExecTime);
    
    if (remaining <= 0 || remaining > delay) {
      if (timeoutId) {
        clearTimeout(timeoutId);
        timeoutId = null;
      }
      lastExecTime = now;
      func.apply(context, args);
    } else if (!timeoutId && trailing) {
      timeoutId = setTimeout(() => {
        lastExecTime = leading ? Date.now() : 0;
        timeoutId = null;
        func.apply(context, args);
      }, remaining);
    }
  };
}

// ============================================
// 5. DEBOUNCE vs THROTTLE - KEY DIFFERENCES
// ============================================

/**
 * DEBOUNCE:
 * - Waits for pause in events
 * - Resets timer on each call
 * - Best for: Search input, form validation, window resize
 * - Example: User stops typing for 500ms, then search
 * 
 * THROTTLE:
 * - Executes at regular intervals
 * - Doesn't reset timer
 * - Best for: Scroll events, mouse move, API calls
 * - Example: Execute every 1000ms regardless of how many events
 */

// Visual comparison
let debounceCount = 0;
let throttleCount = 0;

const debouncedFn = debounce(() => {
  debounceCount++;
  console.log('\n--- Comparison ---');
  console.log('Debounce executed:', debounceCount);
}, 100);

const throttledFn = throttle(() => {
  throttleCount++;
  console.log('Throttle executed:', throttleCount);
}, 100);

// Simulate rapid calls
// for (let i = 0; i < 10; i++) {
//   debouncedFn();
//   throttledFn();
//   // Wait 50ms
// }
// Result: Debounce executes once, Throttle executes multiple times

// ============================================
// 6. PRACTICAL EXAMPLES - DEBOUNCE
// ============================================

// Example 1: Search input
function createSearchInput() {
  const searchInput = document.createElement('input');
  
  const debouncedSearch = debounce((query) => {
    console.log('\n--- Debounce Examples ---');
    console.log('API call for:', query);
    // Make API call here
  }, 500);
  
  searchInput.addEventListener('input', (e) => {
    debouncedSearch(e.target.value);
  });
  
  return searchInput;
}

// Example 2: Window resize
const debouncedResize = debounce(() => {
  console.log('Window resized');
  // Recalculate layout
}, 250);

// window.addEventListener('resize', debouncedResize);

// Example 3: Button click (prevent double-click)
const debouncedSubmit = debounceAdvanced((formData) => {
  console.log('Form submitted:', formData);
  // Submit form
}, 1000, true); // Execute immediately, then debounce

// Example 4: Auto-save
function createAutoSave() {
  let content = '';
  
  const debouncedSave = debounce(() => {
    console.log('Auto-saving:', content);
    // Save to server
  }, 2000);
  
  return {
    update(newContent) {
      content = newContent;
      debouncedSave();
    }
  };
}

const autoSave = createAutoSave();
// autoSave.update('New content'); // Triggers save after 2s of no updates

// ============================================
// 7. PRACTICAL EXAMPLES - THROTTLE
// ============================================

// Example 1: Scroll events
const throttledScrollHandler = throttle(() => {
  console.log('\n--- Throttle Examples ---');
  console.log('Scroll position:', window.scrollY);
  // Update UI based on scroll
}, 100);

// window.addEventListener('scroll', throttledScrollHandler);

// Example 2: Mouse move
const throttledMouseMove = throttle((e) => {
  console.log('Mouse position:', e.clientX, e.clientY);
  // Update tooltip or cursor
}, 16); // ~60fps

// document.addEventListener('mousemove', throttledMouseMove);

// Example 3: API rate limiting
const throttledAPICall = throttle(async (endpoint) => {
  console.log('API call to:', endpoint);
  // const response = await fetch(endpoint);
  // return response.json();
}, 1000); // Max 1 call per second

// Example 4: Game loop
const throttledGameUpdate = throttle(() => {
  // Update game state
  console.log('Game updated');
}, 16); // ~60fps

// ============================================
// 8. COMBINING DEBOUNCE AND THROTTLE
// ============================================

/**
 * Sometimes you need both:
 * - Throttle for immediate feedback
 * - Debounce for final action
 */

function createSmartSearch() {
  let searchResults = [];
  
  // Throttle for showing results as user types
  const throttledShowResults = throttle((query) => {
    console.log('\n--- Combined Example ---');
    console.log('Showing results for:', query);
    // Show intermediate results
  }, 300);
  
  // Debounce for final search
  const debouncedFinalSearch = debounce((query) => {
    console.log('Final search for:', query);
    // Perform final search
  }, 1000);
  
  return function(query) {
    throttledShowResults(query); // Show results frequently
    debouncedFinalSearch(query); // Final search after pause
  };
}

const smartSearch = createSmartSearch();
// smartSearch('hello');

// ============================================
// 9. DEBOUNCE WITH CANCELLATION
// ============================================

function debounceCancellable(func, delay) {
  let timeoutId;
  
  const debounced = function(...args) {
    clearTimeout(timeoutId);
    timeoutId = setTimeout(() => {
      func.apply(this, args);
    }, delay);
  };
  
  debounced.cancel = function() {
    clearTimeout(timeoutId);
  };
  
  return debounced;
}

const cancellableDebounce = debounceCancellable(() => {
  console.log('\n--- Cancellable Debounce ---');
  console.log('Executed');
}, 1000);

// cancellableDebounce();
// cancellableDebounce.cancel(); // Cancel execution

// ============================================
// 10. THROTTLE WITH CANCELLATION
// ============================================

function throttleCancellable(func, delay) {
  let timeoutId;
  let lastExecTime = 0;
  
  const throttled = function(...args) {
    const now = Date.now();
    
    if (now - lastExecTime >= delay) {
      lastExecTime = now;
      func.apply(this, args);
    } else {
      clearTimeout(timeoutId);
      timeoutId = setTimeout(() => {
        lastExecTime = Date.now();
        func.apply(this, args);
      }, delay - (now - lastExecTime));
    }
  };
  
  throttled.cancel = function() {
    clearTimeout(timeoutId);
    lastExecTime = 0;
  };
  
  return throttled;
}

// ============================================
// 11. PERFORMANCE COMPARISON
// ============================================

/**
 * Performance considerations:
 * 
 * DEBOUNCE:
 * - Fewer function calls (better for expensive operations)
 * - May delay execution significantly
 * - Good for: API calls, DOM updates
 * 
 * THROTTLE:
 * - Regular function calls
 * - More predictable execution
 * - Good for: UI updates, animations
 */

// Example: Expensive operation
function expensiveOperation(data) {
  // Simulate expensive operation
  console.log('\n--- Performance ---');
  console.log('Processing:', data);
}

// Debounce: Executes once after pause
const debouncedExpensive = debounce(expensiveOperation, 500);

// Throttle: Executes at regular intervals
const throttledExpensive = throttle(expensiveOperation, 500);

// ============================================
// 12. REAL-WORLD USE CASES
// ============================================

// Use Case 1: Search with debounce
const searchInput = {
  value: '',
  onInput(value) {
    this.value = value;
    debouncedSearch(value);
  }
};

// Use Case 2: Infinite scroll with throttle
const infiniteScroll = {
  loadMore() {
    console.log('\n--- Real-World Use Cases ---');
    console.log('Loading more content...');
  }
};

const throttledLoadMore = throttle(() => {
  infiniteScroll.loadMore();
}, 1000);

// Use Case 3: Resize handler with debounce
const resizeHandler = debounce(() => {
  console.log('Recalculating layout...');
}, 250);

// Use Case 4: Button click with debounce (prevent spam)
const submitButton = {
  onClick() {
    console.log('Submitting form...');
  }
};

const debouncedSubmit = debounceAdvanced(() => {
  submitButton.onClick();
}, 1000, true); // Execute immediately, then debounce

// ============================================
// SUMMARY
// ============================================
/*
DEBOUNCE:
- Purpose: Wait for pause before executing
- Behavior: Resets timer on each call
- Use when: You want to wait for user to finish
- Examples: Search input, form validation, window resize
- Implementation: clearTimeout + setTimeout

THROTTLE:
- Purpose: Limit execution frequency
- Behavior: Executes at regular intervals
- Use when: You want regular updates
- Examples: Scroll events, mouse move, API rate limiting
- Implementation: Track last execution time

Key Differences:
1. Debounce waits for pause, throttle executes regularly
2. Debounce resets timer, throttle doesn't
3. Debounce = "execute after pause"
4. Throttle = "execute at most once per period"

When to Use:
- Debounce: Search, validation, resize, auto-save
- Throttle: Scroll, mousemove, API calls, animations

Best Practices:
- Use debounce for expensive operations (API calls)
- Use throttle for frequent UI updates
- Combine both for complex scenarios
- Always provide cancellation when possible
- Consider leading/trailing options for better UX
*/
