import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db";
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

function authenticateToken(request) {
  const authHeader = request.headers.get('authorization');
  const token = authHeader && authHeader.split(' ')[1];
  
  console.log('Auth Header:', authHeader);
  console.log('Token:', token ? 'Present' : 'Missing');
  
  if (!token) {
    console.log('No token provided');
    return null;
  }
  
  try {
    const decoded = jwt.verify(token, JWT_SECRET);
    console.log('Decoded token:', decoded);
    return decoded;
  } catch (error) {
    console.log('Token verification failed:', error.message);
    return null;
  }
}

// GET all products - public access
export async function GET() {
  try {
    const promisePool = mysqlPool.promise();
    const [rows] = await promisePool.query(`
      SELECT p.*, u.name as created_by_name 
      FROM products p 
      LEFT JOIN users u ON p.created_by = u.id 
      ORDER BY p.created_at DESC
    `);
    
    return NextResponse.json(rows || []);
  } catch (error) {
    console.error("Database error:", error);
    return NextResponse.json([], { status: 200 });
  }
}

// POST new product - admin only
export async function POST(request) {
  const user = authenticateToken(request);
  
  console.log('User in POST request:', user);
  
  if (!user) {
    console.log('No user authenticated');
    return NextResponse.json({ error: "Authentication required" }, { status: 401 });
  }
  
  if (user.role !== 'admin') {
    console.log('User role is not admin:', user.role);
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }
  
  console.log('Admin access granted for user:', user.email);
  
  try {
    const body = await request.json();
    const { name, description, price, category, image_url, stock_quantity } = body;

    const promisePool = mysqlPool.promise();
    const [result] = await promisePool.query(
      `INSERT INTO products (name, description, price, category, image_url, stock_quantity, created_by) 
       VALUES (?, ?, ?, ?, ?, ?, ?)`,
      [name, description, price, category, image_url, stock_quantity, user.userId]
    );
    
    const [rows] = await promisePool.query(
      'SELECT * FROM products WHERE id = ?',
      [result.insertId]
    );
    
    return NextResponse.json(rows[0], { status: 201 });
  } catch (error) {
    console.error("Create product error:", error);
    return NextResponse.json(
      { error: "Failed to create product" },
      { status: 500 }
    );
  }
}