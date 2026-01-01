'use client';

import { useEffect, useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { useRouter } from 'next/navigation';
import FarmerDashboard from '@/components/dashboard/FarmerDashboard';
import InvestorDashboard from '@/components/dashboard/InvestorDashboard';
import { Loader2 } from 'lucide-react';

export default function ProfilePage() {
    const { user, loading: authLoading } = useAuth();
    const router = useRouter();
    const [profile, setProfile] = useState<any>(null);
    const [loading, setLoading] = useState(true);

    const [error, setError] = useState('');

    useEffect(() => {
        if (!authLoading) {
            if (!user) {
                router.push('/login');
            } else {
                fetchProfile(user.mobile);
            }
        }
    }, [user, authLoading, router]);

    const fetchProfile = async (mobile: string) => {
        try {
            setError('');
            const res = await fetch(`/api/user/profile?mobile=${mobile}`);
            const data = await res.json();
            if (data.success) {
                setProfile(data.user);
            } else {
                setError(data.error || 'Failed to load profile');
            }
        } catch (error) {
            console.error('Error fetching profile:', error);
            setError('An unexpected error occurred');
        } finally {
            setLoading(false);
        }
    };

    const handleUpdate = async (updatedData: any) => {
        try {
            const res = await fetch('/api/user/profile', {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ mobile: user?.mobile, ...updatedData })
            });
            const data = await res.json();
            if (data.success) {
                setProfile(data.user);
            }
        } catch (error) {
            console.error('Error updating profile:', error);
        }
    };

    if (authLoading || loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <Loader2 className="animate-spin text-brand-green" size={48} />
            </div>
        );
    }

    if (error) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-center">
                    <h2 className="text-2xl font-bold text-red-600 mb-2">Error</h2>
                    <p className="text-gray-600">{error}</p>
                    <button
                        onClick={() => window.location.reload()}
                        className="mt-4 px-4 py-2 bg-brand-green text-white rounded-lg hover:bg-emerald-700 transition"
                    >
                        Retry
                    </button>
                </div>
            </div>
        );
    }

    if (!profile) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <div className="text-center">
                    <h2 className="text-xl font-bold text-gray-700">Profile Not Found</h2>
                    <p className="text-gray-500 mt-2">We couldn't find a profile associated with your account.</p>
                </div>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 pt-32 pb-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                {profile.role === 'farmer' ? (
                    <FarmerDashboard profile={profile} onUpdate={handleUpdate} />
                ) : (
                    <InvestorDashboard profile={profile} onUpdate={handleUpdate} />
                )}
            </div>
        </div>
    );
}
