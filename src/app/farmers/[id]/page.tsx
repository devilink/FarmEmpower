'use client';

import { useEffect, useState, use } from 'react';
import { User, MapPin, Sprout, Tractor, Loader2 } from 'lucide-react';
import Link from 'next/link';

export default function FarmerProfilePage({ params }: { params: Promise<{ id: string }> }) {
    const [farmer, setFarmer] = useState<any>(null);
    const [loading, setLoading] = useState(true);
    const resolvedParams = use(params);

    useEffect(() => {
        async function fetchFarmer() {
            try {
                const res = await fetch(`/api/users/${resolvedParams.id}`);
                const data = await res.json();
                if (data.success) {
                    setFarmer(data.user);
                }
            } catch (error) {
                console.error('Error fetching farmer:', error);
            } finally {
                setLoading(false);
            }
        }
        fetchFarmer();
    }, [resolvedParams.id]);

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center bg-slate-50">
                <Loader2 className="animate-spin text-brand-green" size={48} />
            </div>
        );
    }

    if (!farmer) {
        return (
            <div className="min-h-screen flex flex-col items-center justify-center bg-slate-50 gap-4">
                <h2 className="text-2xl font-bold text-gray-800">Farmer Not Found</h2>
                <Link href="/farmers" className="text-brand-green hover:underline">Back to Farmers Board</Link>
            </div>
        );
    }

    return (
        <div className="min-h-screen bg-slate-50 pt-32 pb-12 px-4 sm:px-6 lg:px-8">
            <div className="max-w-5xl mx-auto space-y-8">
                {/* Header Section */}
                <div className="bg-white rounded-3xl overflow-hidden shadow-sm border border-gray-100">
                    <div className="h-48 bg-gradient-to-r from-emerald-800 to-green-600 relative">
                        <Link href="/farmers" className="absolute top-6 left-6 bg-white/20 backdrop-blur-md text-white px-4 py-2 rounded-full text-sm font-bold hover:bg-white/30 transition">
                            ← Back
                        </Link>
                    </div>
                    <div className="px-8 pb-8">
                        <div className="relative -mt-16 mb-6 flex flex-col md:flex-row items-end gap-6">
                            <div className="w-32 h-32 rounded-full border-4 border-white bg-slate-100 shadow-lg flex items-center justify-center overflow-hidden">
                                {farmer.profileImage ? (
                                    <img src={farmer.profileImage} alt={farmer.name} className="w-full h-full object-cover" />
                                ) : (
                                    <User size={64} className="text-gray-300" />
                                )}
                            </div>
                            <div className="flex-1 mb-2">
                                <h1 className="text-3xl font-bold text-gray-900">{farmer.name || 'Farmer'}</h1>
                                <div className="flex items-center gap-4 text-gray-500 mt-1">
                                    <span className="flex items-center gap-1"><MapPin size={16} /> {farmer.farmDetails?.location || 'India'}</span>
                                    <span className="bg-green-100 text-brand-green text-xs px-2 py-0.5 rounded-full font-bold">Verified Farmer</span>
                                </div>
                            </div>
                            <button className="bg-emerald-900 text-white px-8 py-3 rounded-xl font-bold hover:bg-emerald-700 transition shadow-lg shadow-brand-green/20">
                                Contact for Investment
                            </button>
                        </div>

                        <div className="grid md:grid-cols-3 gap-8 mt-8">
                            <div className="md:col-span-2 space-y-8">
                                <div>
                                    <h2 className="text-xl font-bold text-gray-900 mb-4">About the Farm</h2>
                                    <p className="text-gray-600 leading-relaxed">
                                        {farmer.bio || 'This farmer has not added a bio yet. Contact them to learn more about their farming practices and vision.'}
                                    </p>
                                </div>

                                <div className="grid grid-cols-2 gap-4">
                                    <div className="bg-green-50 p-6 rounded-2xl border border-green-100">
                                        <Sprout className="text-brand-green mb-3" size={32} />
                                        <div className="text-sm text-gray-500 font-medium">Farm Size</div>
                                        <div className="text-xl font-bold text-gray-900">{farmer.farmDetails?.size || 'N/A'} Acres</div>
                                    </div>
                                    <div className="bg-blue-50 p-6 rounded-2xl border border-blue-100">
                                        <Tractor className="text-blue-600 mb-3" size={32} />
                                        <div className="text-sm text-gray-500 font-medium">Primary Crop</div>
                                        <div className="text-xl font-bold text-gray-900">Wait for Analysis</div>
                                    </div>
                                </div>
                            </div>

                            <div className="bg-gray-50 rounded-2xl p-6 h-fit">
                                <h3 className="font-bold text-gray-900 mb-4">Investment Highlights</h3>
                                <ul className="space-y-3 text-sm text-gray-600">
                                    <li className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-brand-green"></div>
                                        Verified Land Records
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-brand-green"></div>
                                        Organic Farming Certified
                                    </li>
                                    <li className="flex items-center gap-2">
                                        <div className="w-2 h-2 rounded-full bg-brand-green"></div>
                                        High Yield Potential
                                    </li>
                                </ul>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
}
