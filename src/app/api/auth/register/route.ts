import { NextRequest, NextResponse } from 'next/server';
import { AuthController } from '@/controllers/authController';
import { RegisterData } from '@/types/auth';

export async function POST(request: NextRequest) {
  try {
    const body: RegisterData = await request.json();
    const result = await AuthController.register(body);

    const status = result.success ? 201 : 400;
    return NextResponse.json(result, { status });
  } catch (error) {
    console.error('Registration API error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}
