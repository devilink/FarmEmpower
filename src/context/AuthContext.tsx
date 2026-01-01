'use client';

import { createContext, useContext, useEffect, useState, ReactNode } from 'react';
import { useRouter } from 'next/navigation';

interface User {
    _id: string;
    name?: string;
    mobile: string;
    role: 'farmer' | 'investor';
}

interface AuthContextType {
    user: User | null;
    isLoading: boolean;
    sendOtp: (mobile: string) => Promise<{ success: boolean; message?: string; error?: string }>;
    verifyOtp: (mobile: string, otp: string, role?: string) => Promise<{ success: boolean; error?: string }>;
    logout: () => void;
}

const AuthContext = createContext<AuthContextType | undefined>(undefined);

export function AuthProvider({ children }: { children: ReactNode }) {
    const [user, setUser] = useState<User | null>(null);
    const [isLoading, setIsLoading] = useState(true);
    const router = useRouter();

    // Load user from localStorage on mount
    useEffect(() => {
        const storedUser = localStorage.getItem('user');
        if (storedUser) {
            setUser(JSON.parse(storedUser));
        }
        setIsLoading(false);
    }, []);

    const sendOtp = async (mobile: string) => {
        try {
            const res = await fetch('/api/auth/otp/send', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ mobile }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.error || 'Failed to send OTP');
            return { success: true, message: data.message };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    };

    const verifyOtp = async (mobile: string, otp: string, role?: string) => {
        try {
            const res = await fetch('/api/auth/otp/verify', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ mobile, otp, role }),
            });
            const data = await res.json();

            if (!res.ok) throw new Error(data.error || 'Verification failed');

            setUser(data.user);
            localStorage.setItem('user', JSON.stringify(data.user)); // Persist session
            router.push('/'); // Redirect to home on success
            return { success: true };
        } catch (error: any) {
            return { success: false, error: error.message };
        }
    };

    const logout = () => {
        setUser(null);
        localStorage.removeItem('user');
        router.push('/login');
    };

    return (
        <AuthContext.Provider value={{ user, isLoading, sendOtp, verifyOtp, logout }}>
            {children}
        </AuthContext.Provider>
    );
}

export function useAuth() {
    const context = useContext(AuthContext);
    if (context === undefined) {
        throw new Error('useAuth must be used within an AuthProvider');
    }
    return context;
}
