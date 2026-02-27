/**
 * ============================================
 * REACT ROUTING - DEEP DIVE
 * ============================================
 * 
 * This file covers:
 * - React Router
 * - BrowserRouter
 * - Routes, Route
 * - useParams, useNavigate
 * - Protected routes
 */

import { 
  BrowserRouter, 
  Routes, 
  Route, 
  Link, 
  useParams, 
  useNavigate,
  useLocation,
  Navigate,
  Outlet
} from 'react-router-dom';

// ============================================
// 1. REACT ROUTER BASICS
// ============================================

/**
 * REACT ROUTER
 * 
 * What is it?
 * - Library for routing in React applications
 * - Enables navigation without page reloads
 * - Client-side routing (SPA)
 * 
 * Installation:
 * npm install react-router-dom
 * 
 * Main Components:
 * - BrowserRouter: Router component
 * - Routes: Container for routes
 * - Route: Individual route definition
 * - Link: Navigation link
 */

// Basic Router Setup
function BasicRouter() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/contact">Contact</Link>
      </nav>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/contact" element={<Contact />} />
      </Routes>
    </BrowserRouter>
  );
}

function Home() {
  return <div>Home Page</div>;
}

function About() {
  return <div>About Page</div>;
}

function Contact() {
  return <div>Contact Page</div>;
}

// ============================================
// 2. BROWSERROUTER
// ============================================

/**
 * BROWSERROUTER
 * 
 * Purpose:
 * - Wraps the application
 * - Enables routing functionality
 * - Uses HTML5 history API
 * 
 * Alternative:
 * - HashRouter: Uses hash (#) in URL
 */

function AppWithRouter() {
  return (
    <BrowserRouter>
      <App />
    </BrowserRouter>
  );
}

function App() {
  return (
    <div>
      <Routes>
        <Route path="/" element={<Home />} />
      </Routes>
    </div>
  );
}

// ============================================
// 3. ROUTES & ROUTE
// ============================================

/**
 * ROUTES & ROUTE
 * 
 * Routes:
 * - Container for Route components
 * - Renders first matching route
 * 
 * Route:
 * - Defines a route
 * - path: URL path
 * - element: Component to render
 */

// Basic Routes
function BasicRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="/users" element={<Users />} />
    </Routes>
  );
}

// Nested Routes
function NestedRoutes() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/dashboard" element={<Dashboard />}>
        <Route path="profile" element={<Profile />} />
        <Route path="settings" element={<Settings />} />
      </Route>
    </Routes>
  );
}

function Dashboard() {
  return (
    <div>
      <h1>Dashboard</h1>
      <nav>
        <Link to="/dashboard/profile">Profile</Link>
        <Link to="/dashboard/settings">Settings</Link>
      </nav>
      <Outlet /> {/* Renders nested routes */}
    </div>
  );
}

function Profile() {
  return <div>Profile Page</div>;
}

function Settings() {
  return <div>Settings Page</div>;
}

// Route Parameters
function RouteWithParams() {
  return (
    <Routes>
      <Route path="/users/:id" element={<UserDetail />} />
      <Route path="/posts/:postId/comments/:commentId" element={<CommentDetail />} />
    </Routes>
  );
}

// ============================================
// 4. useParams
// ============================================

/**
 * useParams
 * 
 * Purpose:
 * - Access route parameters
 * - Returns object with parameter values
 * 
 * Usage:
 * const { id } = useParams();
 */

function UserDetail() {
  const { id } = useParams();
  
  return <div>User ID: {id}</div>;
}

function CommentDetail() {
  const { postId, commentId } = useParams();
  
  return (
    <div>
      <p>Post ID: {postId}</p>
      <p>Comment ID: {commentId}</p>
    </div>
  );
}

// Dynamic Route with Data Fetching
function UserDetailWithData() {
  const { id } = useParams();
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  
  useEffect(() => {
    fetch(`/api/users/${id}`)
      .then(res => res.json())
      .then(data => {
        setUser(data);
        setLoading(false);
      });
  }, [id]);
  
  if (loading) return <div>Loading...</div>;
  if (!user) return <div>User not found</div>;
  
  return (
    <div>
      <h1>{user.name}</h1>
      <p>{user.email}</p>
    </div>
  );
}

// ============================================
// 5. useNavigate
// ============================================

/**
 * useNavigate
 * 
 * Purpose:
 * - Programmatic navigation
 * - Replaces useHistory (v5)
 * - Navigate programmatically
 * 
 * Usage:
 * const navigate = useNavigate();
 * navigate('/path');
 */

function NavigationExample() {
  const navigate = useNavigate();
  
  const handleClick = () => {
    navigate('/about');
  };
  
  const handleGoBack = () => {
    navigate(-1); // Go back
  };
  
  const handleGoForward = () => {
    navigate(1); // Go forward
  };
  
  const handleReplace = () => {
    navigate('/home', { replace: true }); // Replace history
  };
  
  return (
    <div>
      <button onClick={handleClick}>Go to About</button>
      <button onClick={handleGoBack}>Go Back</button>
      <button onClick={handleGoForward}>Go Forward</button>
      <button onClick={handleReplace}>Replace History</button>
    </div>
  );
}

// Navigation with State
function NavigationWithState() {
  const navigate = useNavigate();
  
  const handleNavigate = () => {
    navigate('/user', { 
      state: { from: 'home', timestamp: Date.now() }
    });
  };
  
  return <button onClick={handleNavigate}>Navigate with State</button>;
}

function UserPage() {
  const location = useLocation();
  const state = location.state;
  
  return (
    <div>
      <p>From: {state?.from}</p>
      <p>Timestamp: {state?.timestamp}</p>
    </div>
  );
}

// Conditional Navigation
function ConditionalNavigation() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  
  const handleLogin = () => {
    setIsLoggedIn(true);
    navigate('/dashboard');
  };
  
  const handleLogout = () => {
    setIsLoggedIn(false);
    navigate('/login');
  };
  
  return (
    <div>
      {isLoggedIn ? (
        <button onClick={handleLogout}>Logout</button>
      ) : (
        <button onClick={handleLogin}>Login</button>
      )}
    </div>
  );
}

// ============================================
// 6. PROTECTED ROUTES
// ============================================

/**
 * PROTECTED ROUTES
 * 
 * Purpose:
 * - Restrict access to routes
 * - Require authentication
 * - Redirect if not authorized
 */

// Basic Protected Route
function ProtectedRoute({ children }) {
  const isAuthenticated = localStorage.getItem('token');
  
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }
  
  return children;
}

function AppWithProtectedRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        }
      />
    </Routes>
  );
}

// Protected Route Component
function ProtectedRouteComponent({ element }) {
  const isAuthenticated = useAuth();
  
  return isAuthenticated ? element : <Navigate to="/login" />;
}

function useAuth() {
  // Check authentication
  return !!localStorage.getItem('token');
}

// Protected Route with Roles
function RoleBasedRoute({ children, requiredRole }) {
  const { user } = useAuth();
  
  if (!user) {
    return <Navigate to="/login" />;
  }
  
  if (user.role !== requiredRole) {
    return <Navigate to="/unauthorized" />;
  }
  
  return children;
}

function AppWithRoleBasedRoutes() {
  return (
    <Routes>
      <Route path="/login" element={<Login />} />
      <Route
        path="/admin"
        element={
          <RoleBasedRoute requiredRole="admin">
            <AdminPanel />
          </RoleBasedRoute>
        }
      />
      <Route
        path="/user"
        element={
          <RoleBasedRoute requiredRole="user">
            <UserPanel />
          </RoleBasedRoute>
        }
      />
    </Routes>
  );
}

// Protected Route Hook
function useRequireAuth() {
  const navigate = useNavigate();
  const isAuthenticated = useAuth();
  
  useEffect(() => {
    if (!isAuthenticated) {
      navigate('/login', { replace: true });
    }
  }, [isAuthenticated, navigate]);
  
  return isAuthenticated;
}

function ProtectedPage() {
  const isAuthenticated = useRequireAuth();
  
  if (!isAuthenticated) {
    return null;
  }
  
  return <div>Protected Content</div>;
}

// ============================================
// 7. ADDITIONAL ROUTING FEATURES
// ============================================

// useLocation Hook
function LocationExample() {
  const location = useLocation();
  
  return (
    <div>
      <p>Current path: {location.pathname}</p>
      <p>Search: {location.search}</p>
      <p>Hash: {location.hash}</p>
      <p>State: {JSON.stringify(location.state)}</p>
    </div>
  );
}

// 404 Not Found Route
function NotFoundRoute() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/about" element={<About />} />
      <Route path="*" element={<NotFound />} />
    </Routes>
  );
}

function NotFound() {
  const navigate = useNavigate();
  
  return (
    <div>
      <h1>404 - Page Not Found</h1>
      <button onClick={() => navigate('/')}>Go Home</button>
    </div>
  );
}

// Query Parameters
function QueryParamsExample() {
  const [searchParams, setSearchParams] = useSearchParams();
  const query = searchParams.get('q');
  
  return (
    <div>
      <input
        value={query || ''}
        onChange={(e) => setSearchParams({ q: e.target.value })}
        placeholder="Search"
      />
      <p>Search query: {query}</p>
    </div>
  );
}

// Redirect Component
function RedirectExample() {
  return (
    <Routes>
      <Route path="/old-path" element={<Navigate to="/new-path" replace />} />
      <Route path="/new-path" element={<NewPage />} />
    </Routes>
  );
}

function NewPage() {
  return <div>New Page</div>;
}

// Route with Index
function IndexRoute() {
  return (
    <Routes>
      <Route path="/dashboard" element={<Dashboard />}>
        <Route index element={<DashboardHome />} />
        <Route path="profile" element={<Profile />} />
      </Route>
    </Routes>
  );
}

function DashboardHome() {
  return <div>Dashboard Home</div>;
}

// ============================================
// 8. COMPLETE ROUTING EXAMPLE
// ============================================

function CompleteRoutingExample() {
  return (
    <BrowserRouter>
      <nav>
        <Link to="/">Home</Link>
        <Link to="/about">About</Link>
        <Link to="/users">Users</Link>
        <Link to="/dashboard">Dashboard</Link>
      </nav>
      
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/about" element={<About />} />
        <Route path="/users" element={<Users />} />
        <Route path="/users/:id" element={<UserDetail />} />
        <Route
          path="/dashboard"
          element={
            <ProtectedRoute>
              <Dashboard />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardHome />} />
          <Route path="profile" element={<Profile />} />
          <Route path="settings" element={<Settings />} />
        </Route>
        <Route path="/login" element={<Login />} />
        <Route path="*" element={<NotFound />} />
      </Routes>
    </BrowserRouter>
  );
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. React Router: Client-side routing library
 * 2. BrowserRouter: Wraps app, enables routing
 * 3. Routes/Route: Define routes
 * 4. useParams: Access route parameters
 * 5. useNavigate: Programmatic navigation
 * 6. Protected routes: Restrict access
 * 7. Nested routes: Hierarchical routing
 * 8. 404 handling: Catch-all route
 * 
 * BEST PRACTICES:
 * - Use BrowserRouter at app root
 * - Protect sensitive routes
 * - Handle 404 cases
 * - Use Link for navigation
 * - Use useNavigate for programmatic navigation
 * 
 * NEXT STEPS:
 * - Learn Error Handling
 * - Understand State Management
 */

export {
  BasicRouter,
  Home,
  About,
  Contact,
  AppWithRouter,
  App,
  BasicRoutes,
  Users,
  NestedRoutes,
  Dashboard,
  Profile,
  Settings,
  RouteWithParams,
  UserDetail,
  CommentDetail,
  UserDetailWithData,
  NavigationExample,
  NavigationWithState,
  UserPage,
  ConditionalNavigation,
  ProtectedRoute,
  AppWithProtectedRoutes,
  ProtectedRouteComponent,
  useAuth,
  RoleBasedRoute,
  AppWithRoleBasedRoutes,
  useRequireAuth,
  ProtectedPage,
  LocationExample,
  NotFoundRoute,
  NotFound,
  QueryParamsExample,
  RedirectExample,
  NewPage,
  IndexRoute,
  DashboardHome,
  CompleteRoutingExample
};
