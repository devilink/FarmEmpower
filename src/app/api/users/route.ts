import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import User from '@/models/User';

export async function GET(request: Request) {
    try {
        const { searchParams } = new URL(request.url);
        const role = searchParams.get('role');

        if (!role || !['farmer', 'investor'].includes(role)) {
            return NextResponse.json(
                { error: 'Valid role (farmer or investor) is required' },
                { status: 400 }
            );
        }

        await dbConnect();

        // Fetch users with selected fields, sorted by newest first
        const users = await User.find({ role })
            .select('name mobile role createdAt')
            .sort({ createdAt: -1 });

        return NextResponse.json({ success: true, users });
    } catch (error) {
        console.error('Fetch Users Error:', error);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
