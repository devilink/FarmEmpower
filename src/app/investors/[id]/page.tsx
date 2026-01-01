'use client';

import { useEffect, useState, use } from 'react';
import { User, TrendingUp, ShieldCheck, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function InvestorProfilePage({ params }: { params: Promise<{ id: string }> }) {
    const [investor, setInvestor] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const resolvedParams = use(params);

    useEffect(() => {
        async function fetchInvestor() {
            try {
                const res = await fetch(`/api/users/${resolvedParams.id}`);
                const data = await res.json();
                if (data.success) {
                    setInvestor(data.user);
                }
            } catch (error) {
                console.error('Error fetching investor:', error);
            } finally {
                setLoading(false);
            }
        }
        fetchInvestor();
    }, [resolvedParams.id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <Loader2 className="animate-spin text-blue-900" size={48} />
            </div>
        );
    }

    if (!investor) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 gap-4">
                <h2 className="text-2xl font-bold text-gray-800">Investor Not Found</h2>
                <Link href="/investors" className="text-blue-900 hover:underline">Back to Investors Board</Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 pt-32 pb-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto space-y-8">
                {/* Header Section */}
                <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
                    <div className="h-48 bg-gradient-to-r from-blue-900 to-blue-700 relative">
                        <Link href="/investors" className="absolute top-6 left-6 bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-white/30 transition">
                            ← Back
                        </Link>
                    </div>
                    <div className="px-8 pb-8">
                        <div className="relative -mt-16 mb-6 flex flex-col md:flex-row items-end gap-6">
                            <div className="w-32 h-32 rounded-full border-4 border-white bg-slate-100 shadow-lg flex items-center justify-center overflow-hidden">
                                {investor.profileImage ? (
                                    <img src={investor.profileImage} alt={investor.name} className="w-full h-full object-cover" />
                                ) : (
                                    <User size={64} className="text-gray-300" />
                                )}
                            </div>
                            <div className="flex-1 mb-2">
                                <h1 className="text-3xl font-bold text-gray-900">{investor.name || 'Investor'}</h1>
                                <div className="flex items-center gap-4 text-gray-500 mt-1">
                                    <span className="bg-blue-100 text-blue-900 text-xs px-2 py-0.5 rounded-full font-bold">Verified Investor</span>
                                    <span className="flex items-center gap-1 text-xs text-gray-400"><ShieldCheck size={14} /> KYC Verified</span>
                                </div>
                            </div>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8 mt-8">
                            <div className="md:col-span-2 space-y-8">
                                <div>
                                    <h2 className="text-xl font-bold text-gray-900 mb-4">Investment Vision</h2>
                                    <p className="text-gray-600 leading-relaxed">
                                        {investor.bio || 'This investor is looking for sustainable farming opportunities in India. They focus on long-term growth and empowering rural communities.'}
                                    </p>
                                </div>

                                <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100 flex items-center gap-4">
                                    <TrendingUp className="text-blue-900" size={32} />
                                    <div>
                                        <div className="text-sm text-gray-500 font-medium">Interest Areas</div>
                                        <div className="text-lg font-bold text-gray-900">Organic Farming, Agri-Tech, Sustainable Irrigation</div>
                                    </div>
                                </div>
                            </div>
                            <div className="bg-gray-50 rounded-2xl p-6 h-fit">
                                <h3 className="font-bold text-gray-900 mb-4">Investor Badge</h3>
                                <div className="flex flex-col items-center text-center p-4 bg-white rounded-xl shadow-sm">
                                    <div className="w-16 h-16 bg-yellow-100 rounded-full flex items-center justify-center mb-2">
                                        <span className="text-2xl">🌱</span>
                                    </div>
                                    <div className="font-bold text-gray-800">Early Believer</div>
                                    <div className="text-xs text-gray-500">Joined FarmEmpower in 2024</div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
