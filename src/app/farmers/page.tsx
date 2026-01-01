'use client';

import { useEffect, useState } from 'react';
import Link from 'next/link';
import { Sprout, User, Phone, Calendar } from 'lucide-react';

interface UserData {
    _id: string;
    name?: string;
    mobile: string;
    role: 'farmer' | 'investor';
    createdAt: string;
}

export default function FarmersPage() {
    const [farmers, setFarmers] = useState<UserData[]>([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        async function fetchFarmers() {
            try {
                const res = await fetch('/api/users?role=farmer');
                const data = await res.json();
                if (data.success) {
                    setFarmers(data.users);
                }
            } catch (error) {
                console.error('Failed to fetch farmers', error);
            } finally {
                setLoading(false);
            }
        }
        fetchFarmers();
    }, []);

    return (
        <div className="min-h-screen bg-slate-50 pt-32 pb-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-7xl mx-auto">
                <div className="flex items-center gap-3 mb-8">
                    <div className="bg-brand-green p-2 rounded-xl text-white">
                        <Sprout size={28} />
                    </div>
                    <h1 className="text-3xl font-bold text-gray-900">Our Farmers</h1>
                </div>

                {loading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {[1, 2, 3, 4, 5, 6].map((i) => (
                            <div key={i} className="h-48 bg-gray-200 rounded-2xl animate-pulse" />
                        ))}
                    </div>
                ) : farmers.length === 0 ? (
                    <div className="text-center py-20 bg-white rounded-3xl border border-gray-100 shadow-sm">
                        <Sprout className="w-16 h-16 text-gray-300 mx-auto mb-4" />
                        <h3 className="text-lg font-medium text-gray-900">No Farmers Found</h3>
                        <p className="text-gray-500">Be the first to join our community!</p>
                    </div>
                ) : (
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                        {farmers.map((farmer) => (
                            <Link href={`/farmers/${farmer._id}`} key={farmer._id} className="block group">
                                <div
                                    className="bg-white p-6 rounded-2xl border border-gray-100 shadow-sm hover:shadow-xl transition-all hover:-translate-y-1 h-full"
                                >
                                    <div className="flex items-start justify-between mb-6">
                                        <div className="bg-green-50 p-3 rounded-full text-brand-green group-hover:bg-brand-green group-hover:text-white transition-colors">
                                            <User size={24} />
                                        </div>
                                        <span className="bg-green-100 text-green-800 text-xs font-bold px-2.5 py-1 rounded-full uppercase tracking-wide">
                                            Verified
                                        </span>
                                    </div>

                                    <h3 className="text-xl font-bold text-gray-900 mb-4">
                                        {farmer.name || `Farmer ${farmer.mobile.slice(-4)}`}
                                    </h3>

                                    <div className="space-y-3 text-sm text-gray-600">
                                        <div className="flex items-center gap-2">
                                            <Phone size={16} className="text-gray-400" />
                                            <span>{farmer.mobile}</span>
                                        </div>
                                        <div className="flex items-center gap-2">
                                            <Calendar size={16} className="text-gray-400" />
                                            <span>Joined {new Date(farmer.createdAt).toLocaleDateString()}</span>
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
