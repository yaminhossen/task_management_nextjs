import { NextRequest, NextResponse } from 'next/server';
import { TaskController } from '@/controllers/taskController';
import { authenticateUser, createAuthResponse } from '@/middleware/auth';
import { CreateTaskData } from '@/types/task';

interface RouteParams {
  params: { id: string };
}

export async function GET(request: NextRequest, { params }: RouteParams) {
  try {
    const user = await authenticateUser(request);
    
    if (!user) {
      return createAuthResponse('Authentication required');
    }

    const result = await TaskController.getTaskById(params.id, user._id);
    const status = result.success ? 200 : 404;
    
    return NextResponse.json(result, { status });
  } catch (error) {
    console.error('Get task API error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}

export async function PUT(request: NextRequest, { params }: RouteParams) {
  try {
    const user = await authenticateUser(request);
    
    if (!user) {
      return createAuthResponse('Authentication required');
    }

    const body: Partial<CreateTaskData> = await request.json();
    const result = await TaskController.updateTask(params.id, user._id, body);

    const status = result.success ? 200 : 400;
    return NextResponse.json(result, { status });
  } catch (error) {
    console.error('Update task API error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}

export async function DELETE(request: NextRequest, { params }: RouteParams) {
  try {
    const user = await authenticateUser(request);
    
    if (!user) {
      return createAuthResponse('Authentication required');
    }

    const result = await TaskController.deleteTask(params.id, user._id);
    const status = result.success ? 200 : 404;
    
    return NextResponse.json(result, { status });
  } catch (error) {
    console.error('Delete task API error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}
