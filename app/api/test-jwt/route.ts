import { NextResponse } from 'next/server';
import { signToken, verifyToken } from '@/lib/auth';

export async function GET() {
  const token = signToken({ userId: '12345' });
  const verified = verifyToken(token);
  return NextResponse.json({ token, verified });
}
