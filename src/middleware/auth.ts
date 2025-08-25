import { NextRequest, NextResponse } from 'next/server';
import jwt from 'jsonwebtoken';
import connectDB from '@/lib/db';
import User from '@/models/User';
import { JWTPayload } from '@/types/auth';

const JWT_SECRET = process.env.JWT_SECRET!;

export async function authenticateUser(request: NextRequest) {
  try {
    const authHeader = request.headers.get('authorization');
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      return null;
    }

    const token = authHeader.substring(7); // Remove 'Bearer ' prefix
    
    if (!token) {
      return null;
    }

    // Verify JWT token
    const decoded = jwt.verify(token, JWT_SECRET) as JWTPayload;
    
    if (!decoded.userId) {
      return null;
    }

    // Connect to database and get user
    await connectDB();
    const user = await User.findById(decoded.userId);
    
    if (!user) {
      return null;
    }

    return {
      _id: user._id.toString(),
      email: user.email,
      name: user.name,
      avatar: user.avatar,
    };
  } catch (error) {
    console.error('Authentication error:', error);
    return null;
  }
}

export function createAuthResponse(message: string = 'Authentication required') {
  return NextResponse.json(
    {
      success: false,
      error: message,
    },
    { status: 401 }
  );
}

export async function requireAuth(request: NextRequest) {
  const user = await authenticateUser(request);
  
  if (!user) {
    return {
      user: null,
      response: createAuthResponse(),
    };
  }

  return {
    user,
    response: null,
  };
}
