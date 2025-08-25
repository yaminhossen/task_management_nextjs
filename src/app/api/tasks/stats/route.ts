import { NextRequest, NextResponse } from 'next/server';
import { TaskController } from '@/controllers/taskController';
import { authenticateUser, createAuthResponse } from '@/middleware/auth';

export async function GET(request: NextRequest) {
  try {
    const user = await authenticateUser(request);
    
    if (!user) {
      return createAuthResponse('Authentication required');
    }

    const result = await TaskController.getTaskStats(user._id);
    const status = result.success ? 200 : 400;
    
    return NextResponse.json(result, { status });
  } catch (error) {
    console.error('Get task stats API error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}
