'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { TrendingUp, User, Phone, Calendar, Briefcase } from 'lucide-react';

interface UserData {
    _id: string;
    name?: string;
    mobile: string;
    role: 'farmer' | 'investor';
    createdAt: string;
}

export default function InvestorsPage() {
    const [investors, setInvestors] = useState<UserData[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchInvestors() {
            try {
                const res = await fetch('/api/users?role=investor');
                const data = await res.json();
                if (data.success) {
                    setInvestors(data.users);
                }
            } catch (error) {
                console.error('Failed to fetch investors', error);
            } finally {
                setLoading(false);
            }
        }
        fetchInvestors();
    }, []);

    return (
        <div className="min-h-screen bg-slate-50 pt-32 pb-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center gap-3 mb-8">
                    <div className="bg-blue-900 p-2 rounded-xl text-white">
                        <TrendingUp size={28} />
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900">Our Investors</h1>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className="h-48 bg-gray-200 rounded-2xl animate-pulse" />
                        ))}
                    </div>
                ) : investors.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm">
                        <Briefcase className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900">No Investors Found</h3>
                        <p className="text-gray-500">Join us to start investing in agriculture!</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {investors.map((investor) => (
                            <Link href={`/investors/${investor._id}`} key={investor._id} className="block group">
                                <div
                                    className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 h-full"
                                >
                                    <div className="flex items-start justify-between mb-6">
                                        <div className="bg-blue-50 p-3 rounded-full text-blue-900 group-hover:bg-blue-900 group-hover:text-white transition-colors">
                                            <User size={24} />
                                        </div>
                                        <span className="bg-blue-100 text-blue-800 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">
                                            Active
                                        </span>
                                    </div>

                                    <h3 className="text-xl font-bold text-gray-900 mb-4">
                                        {investor.name || `Investor ${investor.mobile.slice(-4)}`}
                                    </h3>

                                    <div className="space-y-3 text-sm text-gray-600">
                                        <div className="flex items-center gap-2">
                                            <Phone size={16} className="text-gray-400" />
                                            <span>{investor.mobile}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Calendar size={16} className="text-gray-400" />
                                            <span>Joined {new Date(investor.createdAt).toLocaleDateString()}</span>
                                        </div>
                                    </div>
                                </div>
                            </Link>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
}
