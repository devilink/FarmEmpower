import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Otp from '@/models/Otp';
import User from '@/models/User';

export async function POST(request: Request) {
    try {
        const { mobile, otp, role } = await request.json();

        if (!mobile || !otp) {
            return NextResponse.json(
                { error: 'Mobile and OTP are required' },
                { status: 400 }
            );
        }

        await dbConnect();

        // 1. Verify OTP
        const otpRecord = await Otp.findOne({ mobile, otp });

        if (!otpRecord) {
            return NextResponse.json(
                { error: 'Invalid or expired OTP' },
                { status: 400 }
            );
        }

        // 2. Find or Create User
        let user = await User.findOne({ mobile });

        if (!user) {
            if (!role) {
                return NextResponse.json(
                    { error: 'Role is required for new users' },
                    { status: 400 }
                );
            }
            // Create new user
            user = await User.create({
                mobile,
                role,
                // name is optional initially
            });
        }

        // 3. Clear OTP (prevent reuse) - Optional, but good practice
        await Otp.deleteOne({ _id: otpRecord._id });

        // 4. Return User Data (excluding sensitive info if any)
        return NextResponse.json({
            success: true,
            user: {
                _id: user._id,
                name: user.name,
                mobile: user.mobile,
                role: user.role,
            },
        });
    } catch (error) {
        console.error('Verify OTP Error:', error);
        return NextResponse.json(
            { error: 'Internal Server Error' },
            { status: 500 }
        );
    }
}
