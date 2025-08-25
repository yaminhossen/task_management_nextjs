import { NextRequest, NextResponse } from 'next/server';
import { TaskController } from '@/controllers/taskController';
import { authenticateUser, createAuthResponse } from '@/middleware/auth';
import { CreateTaskData, TaskFilters } from '@/types/task';

export async function GET(request: NextRequest) {
  try {
    const user = await authenticateUser(request);
    
    if (!user) {
      return createAuthResponse('Authentication required');
    }

    const { searchParams } = new URL(request.url);
    
    const filters: TaskFilters = {
      status: searchParams.get('status') || undefined,
      priority: searchParams.get('priority') || undefined,
      category: searchParams.get('category') || undefined,
      search: searchParams.get('search') || undefined,
      sortBy: searchParams.get('sortBy') as any || undefined,
      sortOrder: searchParams.get('sortOrder') as 'asc' | 'desc' || undefined,
    };

    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');

    const result = await TaskController.getAllTasks(user._id, filters, page, limit);
    const status = result.success ? 200 : 400;
    
    return NextResponse.json(result, { status });
  } catch (error) {
    console.error('Get tasks API error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const user = await authenticateUser(request);
    
    if (!user) {
      return createAuthResponse('Authentication required');
    }

    const body: CreateTaskData = await request.json();
    const result = await TaskController.createTask(user._id, body);

    const status = result.success ? 201 : 400;
    return NextResponse.json(result, { status });
  } catch (error) {
    console.error('Create task API error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}
