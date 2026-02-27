/**
 * ============================================
 * API ROUTES & BACKEND
 * ============================================
 * 
 * This file covers:
 * - API Routes (/api)
 * - Edge vs Node runtimes
 * - Middleware
 * - Request/Response handling
 * - Authentication in API routes
 */

// ============================================
// 1. API ROUTES (APP ROUTER)
// ============================================

class APIRoutesAppRouter {
  static basicRoute() {
    return `// app/api/users/route.js
export async function GET(request) {
  const users = await getUsers();
  return Response.json(users);
}

export async function POST(request) {
  const body = await request.json();
  const user = await createUser(body);
  return Response.json(user, { status: 201 });
}`;
  }

  static allMethods() {
    return `// app/api/users/[id]/route.js
export async function GET(request, { params }) {
  const user = await getUser(params.id);
  return Response.json(user);
}

export async function PUT(request, { params }) {
  const body = await request.json();
  const user = await updateUser(params.id, body);
  return Response.json(user);
}

export async function DELETE(request, { params }) {
  await deleteUser(params.id);
  return Response.json({ deleted: true });
}

export async function PATCH(request, { params }) {
  const body = await request.json();
  const user = await patchUser(params.id, body);
  return Response.json(user);
}`;
  }
}

// ============================================
// 2. API ROUTES (PAGES ROUTER)
// ============================================

class APIRoutesPagesRouter {
  static example() {
    return `// pages/api/users.js
export default function handler(req, res) {
  if (req.method === 'GET') {
    const users = getUsers();
    res.status(200).json(users);
  } else if (req.method === 'POST') {
    const user = createUser(req.body);
    res.status(201).json(user);
  } else {
    res.setHeader('Allow', ['GET', 'POST']);
    res.status(405).end(\`Method \${req.method} Not Allowed\`);
  }
}`;
  }

  static withId() {
    return `// pages/api/users/[id].js
export default function handler(req, res) {
  const { id } = req.query;
  
  if (req.method === 'GET') {
    const user = getUser(id);
    res.status(200).json(user);
  } else if (req.method === 'DELETE') {
    deleteUser(id);
    res.status(204).end();
  }
}`;
  }
}

// ============================================
// 3. EDGE vs NODE RUNTIMES
// ============================================

class EdgeVsNodeRuntime {
  static edgeRuntime() {
    return {
      definition: 'Runs on Edge (V8 isolates)',
      location: 'Edge locations (closer to users)',
      features: [
        'Faster cold starts',
        'Lower latency',
        'Limited APIs',
        'Smaller bundle'
      ],
      limitations: [
        'No Node.js APIs',
        'Limited runtime',
        'Smaller request/response size'
      ],
      useCase: 'Simple APIs, redirects, A/B testing',
      example: `// app/api/hello/route.js
export const runtime = 'edge';

export async function GET() {
  return Response.json({ message: 'Hello from Edge!' });
}`
    };
  }

  static nodeRuntime() {
    return {
      definition: 'Runs on Node.js (default)',
      location: 'Server (single region)',
      features: [
        'Full Node.js APIs',
        'Can use all npm packages',
        'Larger bundle allowed',
        'More flexibility'
      ],
      limitations: [
        'Slower cold starts',
        'Higher latency',
        'More resources'
      ],
      useCase: 'Complex APIs, database access, file operations',
      example: `// app/api/users/route.js
// Default: Node.js runtime
import fs from 'fs';

export async function GET() {
  const data = fs.readFileSync('data.json');
  return Response.json(JSON.parse(data));
}`
    };
  }

  static choose() {
    return {
      useEdge: [
        'Simple logic',
        'Need low latency',
        'No Node.js APIs needed',
        'Redirects, rewrites'
      ],
      useNode: [
        'Complex logic',
        'Need Node.js APIs',
        'Database access',
        'File operations',
        'Large dependencies'
      ]
    };
  }
}

// ============================================
// 4. REQUEST/RESPONSE HANDLING
// ============================================

class RequestResponseHandling {
  // Reading request
  static readRequest() {
    return `// App Router
export async function POST(request) {
  // JSON body
  const body = await request.json();
  
  // Form data
  const formData = await request.formData();
  const name = formData.get('name');
  
  // Headers
  const token = request.headers.get('authorization');
  
  // Search params
  const { searchParams } = new URL(request.url);
  const id = searchParams.get('id');
  
  return Response.json({ success: true });
}`;
  }

  // Sending response
  static sendResponse() {
    return `// App Router
export async function GET() {
  // JSON response
  return Response.json({ data: 'value' });
  
  // With status
  return Response.json({ error: 'Not found' }, { status: 404 });
  
  // Text response
  return new Response('Hello', { status: 200 });
  
  // Redirect
  return Response.redirect('https://example.com');
  
  // Headers
  return Response.json({ data: 'value' }, {
    headers: { 'Cache-Control': 'no-store' }
  });
}`;
  }

  // Error handling
  static errorHandling() {
    return `// App Router
export async function GET() {
  try {
    const data = await fetchData();
    return Response.json(data);
  } catch (error) {
    return Response.json(
      { error: error.message },
      { status: 500 }
    );
  }
}`;
  }
}

// ============================================
// 5. AUTHENTICATION IN API ROUTES
// ============================================

class APIAuthentication {
  static tokenAuth() {
    return `// app/api/protected/route.js
export async function GET(request) {
  const token = request.headers.get('authorization');
  
  if (!token || !token.startsWith('Bearer ')) {
    return Response.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
  }
  
  const user = await verifyToken(token.replace('Bearer ', ''));
  
  if (!user) {
    return Response.json(
      { error: 'Invalid token' },
      { status: 401 }
    );
  }
  
  const data = await getProtectedData(user.id);
  return Response.json(data);
}`;
  }

  static sessionAuth() {
    return `// app/api/profile/route.js
import { getServerSession } from 'next-auth';

export async function GET(request) {
  const session = await getServerSession();
  
  if (!session) {
    return Response.json(
      { error: 'Unauthorized' },
      { status: 401 }
    );
  }
  
  const profile = await getProfile(session.user.id);
  return Response.json(profile);
}`;
  }
}

// ============================================
// SUMMARY
// ============================================

/**
 * KEY TAKEAWAYS:
 * 
 * 1. API Routes: Backend endpoints in Next.js
 * 2. App Router: route.js with HTTP methods
 * 3. Pages Router: pages/api/ with handler function
 * 4. Edge Runtime: Fast, limited APIs
 * 5. Node Runtime: Full Node.js, default
 * 6. Handle auth in API routes
 */

export {
  APIRoutesAppRouter,
  APIRoutesPagesRouter,
  EdgeVsNodeRuntime,
  RequestResponseHandling,
  APIAuthentication
};
