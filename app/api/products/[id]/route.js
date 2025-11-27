import { NextResponse } from "next/server";
import { mysqlPool } from "@/utils/db";
import jwt from 'jsonwebtoken';

const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';

function authenticateToken(request) {
  const authHeader = request.headers.get('authorization');
  const token = authHeader && authHeader.split(' ')[1];
  
  if (!token) {
    return null;
  }
  
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (error) {
    return null;
  }
}

// GET single product - public access
export async function GET(request, { params }) {
  const { id } = params;
  
  try {
    const promisePool = mysqlPool.promise();
    const [rows] = await promisePool.query(
      'SELECT p.*, u.name as created_by_name FROM products p LEFT JOIN users u ON p.created_by = u.id WHERE p.id = ?',
      [id]
    );
    
    if (rows.length === 0) {
      return NextResponse.json(
        { message: 'Product not found' },
        { status: 404 }
      );
    }
    
    return NextResponse.json(rows[0]);
  } catch (error) {
    return NextResponse.json(
      { error: error.message },
      { status: 500 }
    );
  }
}

// PUT update product - admin only (no ownership check)
export async function PUT(request, { params }) {
  const user = authenticateToken(request);
  
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }
  
  try {
    const { id } = params;
    const body = await request.json();
    const { name, description, price, category, image_url, stock_quantity } = body;

    const promisePool = mysqlPool.promise();
    
    // Check if product exists
    const [exists] = await promisePool.query(
      'SELECT id FROM products WHERE id = ?',
      [id]
    );
    
    if (exists.length === 0) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    
    await promisePool.query(
      `UPDATE products 
       SET name = ?, description = ?, price = ?, category = ?, image_url = ?, stock_quantity = ?
       WHERE id = ?`,
      [name, description, price, category, image_url, stock_quantity, id]
    );
    
    const [rows] = await promisePool.query(
      'SELECT p.*, u.name as created_by_name FROM products p LEFT JOIN users u ON p.created_by = u.id WHERE p.id = ?',
      [id]
    );
    
    return NextResponse.json(rows[0]);
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

// DELETE product - admin only (no ownership check)
export async function DELETE(request, { params }) {
  const user = authenticateToken(request);
  
  if (!user || user.role !== 'admin') {
    return NextResponse.json({ error: "Admin access required" }, { status: 403 });
  }
  
  try {
    const { id } = params;
    const promisePool = mysqlPool.promise();
    
    // Check if product exists
    const [exists] = await promisePool.query(
      'SELECT id FROM products WHERE id = ?',
      [id]
    );
    
    if (exists.length === 0) {
      return NextResponse.json({ error: "Product not found" }, { status: 404 });
    }
    
    await promisePool.query('DELETE FROM products WHERE id = ?', [id]);
    return NextResponse.json({ message: "Product deleted successfully" });
  } catch (error) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}