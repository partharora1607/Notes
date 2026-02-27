/**
 * ============================================
 * REAL-WORLD TYPESCRIPT EXAMPLES
 * ============================================
 * 
 * This file covers:
 * - API client example
 * - React component types
 * - Express.js route types
 * - Database model types
 * - Error handling patterns
 */

// ============================================
// 1. API CLIENT
// ============================================

interface ApiResponse<T> {
  data: T;
  status: number;
  message: string;
  timestamp: Date;
}

interface User {
  id: number;
  name: string;
  email: string;
  createdAt: Date;
}

class ApiClient {
  private baseUrl: string;

  constructor(baseUrl: string) {
    this.baseUrl = baseUrl;
  }

  async get<T>(endpoint: string): Promise<ApiResponse<T>> {
    const response = await fetch(`${this.baseUrl}${endpoint}`);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  }

  async post<T>(endpoint: string, data: unknown): Promise<ApiResponse<T>> {
    const response = await fetch(`${this.baseUrl}${endpoint}`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(data)
    });
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return response.json();
  }
}

// Usage
const api = new ApiClient("https://api.example.com");
const userResponse = await api.get<User>("/users/1");

// ============================================
// 2. REACT COMPONENT TYPES
// ============================================

import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  onClick: () => void;
  variant?: "primary" | "secondary";
  disabled?: boolean;
}

function Button({ children, onClick, variant = "primary", disabled = false }: ButtonProps) {
  return (
    <button
      onClick={onClick}
      className={`btn btn-${variant}`}
      disabled={disabled}
    >
      {children}
    </button>
  );
}

// Generic component
interface ListProps<T> {
  items: T[];
  renderItem: (item: T) => ReactNode;
  keyExtractor: (item: T) => string | number;
}

function List<T>({ items, renderItem, keyExtractor }: ListProps<T>) {
  return (
    <ul>
      {items.map(item => (
        <li key={keyExtractor(item)}>
          {renderItem(item)}
        </li>
      ))}
    </ul>
  );
}

// ============================================
// 3. EXPRESS.JS ROUTE TYPES
// ============================================

import { Request, Response, NextFunction } from "express";

interface AuthenticatedRequest extends Request {
  user?: {
    id: number;
    email: string;
  };
}

function authMiddleware(
  req: AuthenticatedRequest,
  res: Response,
  next: NextFunction
): void {
  const token = req.headers.authorization;
  if (token) {
    // Verify token and set user
    req.user = { id: 1, email: "user@example.com" };
  }
  next();
}

interface CreateUserBody {
  name: string;
  email: string;
  password: string;
}

function createUser(
  req: Request<{}, {}, CreateUserBody>,
  res: Response<ApiResponse<User>>
): void {
  const { name, email, password } = req.body;
  // Create user logic
  res.json({
    data: { id: 1, name, email, createdAt: new Date() },
    status: 201,
    message: "User created",
    timestamp: new Date()
  });
}

// ============================================
// 4. DATABASE MODEL TYPES
// ============================================

interface BaseModel {
  id: number;
  createdAt: Date;
  updatedAt: Date;
}

interface Product extends BaseModel {
  name: string;
  price: number;
  description: string;
  categoryId: number;
}

interface Category extends BaseModel {
  name: string;
  slug: string;
}

// Repository pattern
interface Repository<T extends BaseModel> {
  findById(id: number): Promise<T | null>;
  findAll(): Promise<T[]>;
  create(data: Omit<T, keyof BaseModel>): Promise<T>;
  update(id: number, data: Partial<Omit<T, keyof BaseModel>>): Promise<T>;
  delete(id: number): Promise<boolean>;
}

class ProductRepository implements Repository<Product> {
  async findById(id: number): Promise<Product | null> {
    // Database query
    return null;
  }

  async findAll(): Promise<Product[]> {
    return [];
  }

  async create(data: Omit<Product, keyof BaseModel>): Promise<Product> {
    // Create product
    return {} as Product;
  }

  async update(id: number, data: Partial<Omit<Product, keyof BaseModel>>): Promise<Product> {
    return {} as Product;
  }

  async delete(id: number): Promise<boolean> {
    return true;
  }
}

// ============================================
// 5. ERROR HANDLING
// ============================================

class AppError extends Error {
  constructor(
    public statusCode: number,
    public message: string,
    public isOperational: boolean = true
  ) {
    super(message);
    this.name = this.constructor.name;
    Error.captureStackTrace(this, this.constructor);
  }
}

class NotFoundError extends AppError {
  constructor(message: string = "Resource not found") {
    super(404, message);
  }
}

class ValidationError extends AppError {
  constructor(public errors: string[]) {
    super(400, "Validation failed");
  }
}

function handleError(error: unknown): AppError {
  if (error instanceof AppError) {
    return error;
  }
  return new AppError(500, "Internal server error", false);
}

// ============================================
// SUMMARY
// ============================================

/**
 * REAL-WORLD PATTERNS:
 * 
 * - API clients: Generic types for responses
 * - React: Props interfaces, generic components
 * - Express: Request/Response types, middleware
 * - Database: Repository pattern with generics
 * - Errors: Custom error classes
 */

export {};
