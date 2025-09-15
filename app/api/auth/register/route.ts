// app/api/auth/register/route.ts
import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';
import bcrypt from 'bcrypt';

export async function POST(req: Request) {
    await dbConnect();
    const { name, email, password } = await req.json();
    if (!email || !password || !name) return NextResponse.json({ error: 'Missing fields' }, { status: 400 });

    const exists = await User.findOne({ email });
    if (exists) return NextResponse.json({ error: 'Email exists' }, { status: 409 });

    const hash = await bcrypt.hash(password, 10);
    const user = await User.create({ name, email, passwordHash: hash });
    return NextResponse.json({ ok: true, id: user._id });
}
