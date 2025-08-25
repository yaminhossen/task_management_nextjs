import { NextRequest, NextResponse } from 'next/server';
import { AuthController } from '@/controllers/authController';
import { LoginData } from '@/types/auth';

export async function POST(request: NextRequest) {
  try {
    const body: LoginData = await request.json();
    const result = await AuthController.login(body);

    const status = result.success ? 200 : 401;
    return NextResponse.json(result, { status });
  } catch (error) {
    console.error('Login API error:', error);
    return NextResponse.json(
      {
        success: false,
        error: 'Internal server error',
      },
      { status: 500 }
    );
  }
}
