import { NextRequest, NextResponse } from 'next/server';
import { AuthController } from '@/controllers/authController';
import { authenticateUser, createAuthResponse } from '@/middleware/auth';

export async function GET(request: NextRequest) {
  try {
    const user = await authenticateUser(request);
    
    if (!user) {
      return createAuthResponse('Authentication required');
    }

    const result = await AuthController.getCurrentUser(user._id);
    const status = result.success ? 200 : 404;
    
    return NextResponse.json(result, { status });
  } catch (error) {
    console.error('Get current user API error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}
