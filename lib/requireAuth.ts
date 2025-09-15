/* eslint-disable @typescript-eslint/no-explicit-any */
// lib/requireAuth.ts
import { verifyToken } from './auth';
import dbConnect from './db';
import User from '@/models/User';

export async function requireAuth(req: Request) {
  const auth = req.headers.get('authorization') || '';
  const token = auth.replace('Bearer ', '');
  if (!token) return null;
  const payload: any = verifyToken(token);
  if (!payload?.sub) return null;
  await dbConnect();
  const user = await User.findById(payload.sub).lean();
  return user || null;
}
