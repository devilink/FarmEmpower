import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Otp from '@/models/Otp';

export async function POST(request: Request) {
    try {
        const { mobile } = await request.json();

        if (!mobile) {
            return NextResponse.json(
                { error: 'Mobile number is required' },
                { status: 400 }
            );
        }

        await dbConnect();

        // Generate a 6-digit OTP
        const otp = Math.floor(100000 + Math.random() * 900000).toString();

        // Upsert OTP document
        await Otp.findOneAndUpdate(
            { mobile },
            { otp, createdAt: new Date() },
            { upsert: true, new: true }
        );

        // MOCK SENDING: Log to console
        console.log(`----------------------------------------`);
        console.log(`🔐 MOCK OTP for ${mobile}: ${otp}`);
        console.log(`----------------------------------------`);

        return NextResponse.json({ success: true, message: 'OTP sent successfully' });
    } catch (error) {
        console.error('Send OTP Error:', error);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
