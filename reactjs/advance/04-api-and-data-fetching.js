/**
 * ============================================
 * API & DATA FETCHING - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - Fetch vs Axios
 * - Handling async data
 * - Debouncing & throttling (concept)
 * - Pagination & infinite scroll (concept)
 */

import React, { useState, useEffect, useCallback, useRef } from 'react';

// ============================================
// 1. FETCH vs AXIOS
// ============================================

/**
 * FETCH vs AXIOS
 * 
 * FETCH (Native):
 * - Built into browsers
 * - Promise-based
 * - No automatic JSON parsing
 * - No request/response interceptors
 * - No automatic request cancellation
 * 
 * AXIOS:
 * - External library
 * - Promise-based
 * - Automatic JSON parsing
 * - Request/response interceptors
 * - Automatic request cancellation
 * - Better error handling
 */

// ============================================
// 2. FETCH API
// ============================================

// Basic Fetch
function BasicFetch() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    fetch('/api/data')
      .then(response => {
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        return response.json();
      })
      .then(data => {
        setData(data);
        setLoading(false);
      })
      .catch(error => {
        setError(error.message);
        setLoading(false);
      });
  }, []);
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  return <div>{JSON.stringify(data)}</div>;
}

// Fetch with Async/Await
function FetchWithAsync() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await fetch('/api/data');
        if (!response.ok) {
          throw new Error('Network response was not ok');
        }
        const data = await response.json();
        setData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  return <div>{JSON.stringify(data)}</div>;
}

// Fetch with POST
function FetchWithPOST() {
  const [result, setResult] = useState(null);
  
  const handleSubmit = async (formData) => {
    try {
      const response = await fetch('/api/submit', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json'
        },
        body: JSON.stringify(formData)
      });
      
      if (!response.ok) {
        throw new Error('Submission failed');
      }
      
      const data = await response.json();
      setResult(data);
    } catch (error) {
      console.error('Error:', error);
    }
  };
  
  return (
    <form onSubmit={(e) => {
      e.preventDefault();
      handleSubmit({ name: 'John' });
    }}>
      <button type="submit">Submit</button>
      {result && <div>{JSON.stringify(result)}</div>}
    </form>
  );
}

// Fetch with Headers
function FetchWithHeaders() {
  const fetchWithAuth = async () => {
    const token = localStorage.getItem('token');
    
    const response = await fetch('/api/protected', {
      headers: {
        'Authorization': `Bearer ${token}`,
        'Content-Type': 'application/json'
      }
    });
    
    return response.json();
  };
  
  return <button onClick={fetchWithAuth}>Fetch Protected Data</button>;
}

// ============================================
// 3. AXIOS
// ============================================

/**
 * AXIOS
 * 
 * Installation:
 * npm install axios
 * 
 * Features:
 * - Automatic JSON parsing
 * - Request/response interceptors
 * - Better error handling
 * - Request cancellation
 */

// Basic Axios
import axios from 'axios';

function BasicAxios() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    axios.get('/api/data')
      .then(response => {
        setData(response.data);
        setLoading(false);
      })
      .catch(error => {
        setError(error.message);
        setLoading(false);
      });
  }, []);
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  return <div>{JSON.stringify(data)}</div>;
}

// Axios with Async/Await
function AxiosWithAsync() {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        const response = await axios.get('/api/data');
        setData(response.data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, []);
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  return <div>{JSON.stringify(data)}</div>;
}

// Axios Instance (Configuration)
const apiClient = axios.create({
  baseURL: 'https://api.example.com',
  timeout: 10000,
  headers: {
    'Content-Type': 'application/json'
  }
});

// Request Interceptor
apiClient.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem('token');
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

// Response Interceptor
apiClient.interceptors.response.use(
  (response) => {
    return response;
  },
  (error) => {
    if (error.response?.status === 401) {
      // Handle unauthorized
      localStorage.removeItem('token');
      window.location.href = '/login';
    }
    return Promise.reject(error);
  }
);

// Using Axios Instance
function ComponentWithAxiosInstance() {
  const [data, setData] = useState(null);
  
  useEffect(() => {
    apiClient.get('/users')
      .then(response => setData(response.data))
      .catch(error => console.error(error));
  }, []);
  
  return <div>{JSON.stringify(data)}</div>;
}

// ============================================
// 4. CUSTOM FETCH HOOK
// ============================================

/**
 * CUSTOM FETCH HOOK
 * 
 * Benefits:
 * - Reusable logic
 * - Consistent error handling
 * - Loading states
 * - Cleaner components
 */

function useFetch(url, options = {}) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch(url, options);
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setData(data);
      } catch (err) {
        setError(err.message);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [url]);
  
  return { data, loading, error };
}

// Using Custom Hook
function ComponentWithCustomHook() {
  const { data, loading, error } = useFetch('/api/users');
  
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;
  return <div>{JSON.stringify(data)}</div>;
}

// Advanced Custom Hook with Refetch
function useFetchWithRefetch(url) {
  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  
  const fetchData = useCallback(async () => {
    try {
      setLoading(true);
      setError(null);
      
      const response = await fetch(url);
      if (!response.ok) {
        throw new Error('Failed to fetch');
      }
      
      const data = await response.json();
      setData(data);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }, [url]);
  
  useEffect(() => {
    fetchData();
  }, [fetchData]);
  
  return { data, loading, error, refetch: fetchData };
}

// ============================================
// 5. DEBOUNCING & THROTTLING
// ============================================

/**
 * DEBOUNCING & THROTTLING
 * 
 * Debouncing:
 * - Wait for pause in events
 * - Execute after delay
 * - Use for: Search inputs, resize events
 * 
 * Throttling:
 * - Execute at most once per interval
 * - Use for: Scroll events, mouse move
 */

// Debounced Search
function DebouncedSearch() {
  const [searchTerm, setSearchTerm] = useState('');
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);
  
  useEffect(() => {
    const timer = setTimeout(() => {
      if (searchTerm) {
        setLoading(true);
        fetch(`/api/search?q=${searchTerm}`)
          .then(res => res.json())
          .then(data => {
            setResults(data);
            setLoading(false);
          });
      } else {
        setResults([]);
      }
    }, 500); // Wait 500ms after user stops typing
    
    return () => clearTimeout(timer);
  }, [searchTerm]);
  
  return (
    <div>
      <input
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search..."
      />
      {loading && <div>Loading...</div>}
      <ul>
        {results.map(result => (
          <li key={result.id}>{result.name}</li>
        ))}
      </ul>
    </div>
  );
}

// Custom Debounce Hook
function useDebounce(value, delay) {
  const [debouncedValue, setDebouncedValue] = useState(value);
  
  useEffect(() => {
    const handler = setTimeout(() => {
      setDebouncedValue(value);
    }, delay);
    
    return () => {
      clearTimeout(handler);
    };
  }, [value, delay]);
  
  return debouncedValue;
}

function SearchWithDebounceHook() {
  const [searchTerm, setSearchTerm] = useState('');
  const debouncedSearchTerm = useDebounce(searchTerm, 500);
  const [results, setResults] = useState([]);
  
  useEffect(() => {
    if (debouncedSearchTerm) {
      fetch(`/api/search?q=${debouncedSearchTerm}`)
        .then(res => res.json())
        .then(setResults);
    }
  }, [debouncedSearchTerm]);
  
  return (
    <div>
      <input
        value={searchTerm}
        onChange={(e) => setSearchTerm(e.target.value)}
        placeholder="Search..."
      />
      <ul>
        {results.map(result => (
          <li key={result.id}>{result.name}</li>
        ))}
      </ul>
    </div>
  );
}

// Throttled Scroll
function ThrottledScroll() {
  const [scrollY, setScrollY] = useState(0);
  const lastScrollTime = useRef(0);
  
  useEffect(() => {
    const handleScroll = () => {
      const now = Date.now();
      if (now - lastScrollTime.current >= 100) { // Throttle to 100ms
        setScrollY(window.scrollY);
        lastScrollTime.current = now;
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);
  
  return <div>Scroll Y: {scrollY}</div>;
}

// ============================================
// 6. PAGINATION
// ============================================

/**
 * PAGINATION
 * 
 * Concepts:
 * - Page-based: Load specific page
 * - Cursor-based: Load after cursor
 * - Infinite scroll: Load more on scroll
 */

// Page-based Pagination
function PageBasedPagination() {
  const [data, setData] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  
  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      try {
        const response = await fetch(`/api/data?page=${page}&limit=10`);
        const result = await response.json();
        setData(result.items);
        setHasMore(result.hasMore);
      } catch (error) {
        console.error(error);
      } finally {
        setLoading(false);
      }
    };
    
    fetchData();
  }, [page]);
  
  return (
    <div>
      <ul>
        {data.map(item => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
      <button 
        onClick={() => setPage(page - 1)} 
        disabled={page === 1 || loading}
      >
        Previous
      </button>
      <span>Page {page}</span>
      <button 
        onClick={() => setPage(page + 1)} 
        disabled={!hasMore || loading}
      >
        Next
      </button>
    </div>
  );
}

// ============================================
// 7. INFINITE SCROLL
// ============================================

/**
 * INFINITE SCROLL
 * 
 * Concept:
 * - Load more data when user scrolls to bottom
 * - Append new data to existing list
 * - Show loading indicator
 */

function InfiniteScroll() {
  const [items, setItems] = useState([]);
  const [page, setPage] = useState(1);
  const [loading, setLoading] = useState(false);
  const [hasMore, setHasMore] = useState(true);
  
  const fetchMore = useCallback(async () => {
    if (loading || !hasMore) return;
    
    setLoading(true);
    try {
      const response = await fetch(`/api/data?page=${page}&limit=20`);
      const result = await response.json();
      setItems(prev => [...prev, ...result.items]);
      setHasMore(result.hasMore);
      setPage(prev => prev + 1);
    } catch (error) {
      console.error(error);
    } finally {
      setLoading(false);
    }
  }, [page, loading, hasMore]);
  
  useEffect(() => {
    fetchMore();
  }, []);
  
  useEffect(() => {
    const handleScroll = () => {
      if (
        window.innerHeight + window.scrollY >= document.body.offsetHeight - 100
      ) {
        fetchMore();
      }
    };
    
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, [fetchMore]);
  
  return (
    <div>
      <ul>
        {items.map(item => (
          <li key={item.id}>{item.name}</li>
        ))}
      </ul>
      {loading && <div>Loading more...</div>}
      {!hasMore && <div>No more items</div>}
    </div>
  );
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. Fetch: Native, simple, no automatic JSON
 * 2. Axios: External, features, better error handling
 * 3. Custom hooks: Reusable fetch logic
 * 4. Debouncing: Wait for pause (search)
 * 5. Throttling: Limit frequency (scroll)
 * 6. Pagination: Page-based or cursor-based
 * 7. Infinite scroll: Load more on scroll
 * 
 * BEST PRACTICES:
 * - Use custom hooks for reusable logic
 * - Handle loading and error states
 * - Debounce search inputs
 * - Throttle scroll events
 * - Clean up subscriptions
 * 
 * NEXT STEPS:
 * - Learn Tailwind CSS
 */

export {
  BasicFetch,
  FetchWithAsync,
  FetchWithPOST,
  FetchWithHeaders,
  BasicAxios,
  AxiosWithAsync,
  apiClient,
  ComponentWithAxiosInstance,
  useFetch,
  ComponentWithCustomHook,
  useFetchWithRefetch,
  DebouncedSearch,
  useDebounce,
  SearchWithDebounceHook,
  ThrottledScroll,
  PageBasedPagination,
  InfiniteScroll
};
