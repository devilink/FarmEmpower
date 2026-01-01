'use client';

import { useState, useEffect } from 'react';
import { User, TrendingUp, PieChart, IndianRupee, ArrowUpRight } from 'lucide-react';

export default function InvestorDashboard({ profile, onUpdate }: { profile: any, onUpdate: any }) {
    const [editMode, setEditMode] = useState(false);
    const [formData, setFormData] = useState(profile);

    useEffect(() => {
        setFormData(profile);
    }, [profile]);

    const handleSave = () => {
        onUpdate(formData);
        setEditMode(false);
    };

    return (
        <div className="space-y-8 animate-in fade-in duration-500">
            {/* 1. Profile Header */}
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-blue-900 to-blue-700"></div>
                <div className="relative pt-12 flex flex-col md:flex-row items-end gap-6 mb-6">
                    <div className="w-32 h-32 rounded-full border-4 border-white bg-slate-100 shadow-lg flex items-center justify-center overflow-hidden">
                        {profile.profileImage ? (
                            <img src={profile.profileImage} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                            <User size={48} className="text-gray-400" />
                        )}
                    </div>
                    <div className="flex-1 mb-2">
                        <h1 className="text-3xl font-bold text-gray-900">{profile.name || 'Investor Name'}</h1>
                        <p className="text-gray-500">Impact Investor • Platinum Member</p>
                    </div>
                    <button
                        onClick={() => editMode ? handleSave() : setEditMode(true)}
                        className={`px-6 py-2 rounded-xl font-bold transition ${editMode ? 'bg-blue-900 text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                    >
                        {editMode ? 'Save Changes' : 'Edit Profile'}
                    </button>
                </div>
                {editMode && (
                    <div className="grid md:grid-cols-2 gap-4 mt-8 bg-gray-50 p-6 rounded-2xl">
                        <input
                            placeholder="Full Name"
                            className="p-3 rounded-lg border"
                            value={formData.name || ''}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                        />
                        <input
                            placeholder="Email"
                            className="p-3 rounded-lg border"
                            value={formData.email || ''}
                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                        />
                    </div>
                )}
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {/* 2. Portfolio Stats */}
                <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm md:col-span-1">
                    <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <PieChart size={20} className="text-blue-900" /> Portfolio
                    </h2>
                    <div className="space-y-6">
                        <div>
                            <div className="text-sm text-gray-500 mb-1">Total Invested</div>
                            <div className="text-3xl font-bold text-gray-900">₹{profile.totalInvested?.toLocaleString() || '0'}</div>
                        </div>
                        <div>
                            <div className="text-sm text-gray-500 mb-1">Current Value</div>
                            <div className="text-2xl font-bold text-green-600 flex items-center gap-2">
                                ₹{(profile.totalInvested * 1.15 || 0).toLocaleString()}
                                <span className="text-xs bg-green-100 px-2 py-0.5 rounded-full flex items-center">+15% <ArrowUpRight size={12} /></span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* 3. Active Investments */}
                <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm md:col-span-2">
                    <h2 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
                        <TrendingUp size={20} className="text-blue-900" /> Active Investments
                    </h2>

                    {(profile.investments || []).length > 0 ? (
                        <div className="space-y-4">
                            {/* Map investments here */}
                        </div>
                    ) : (
                        <div className="bg-gray-50 rounded-2xl p-8 text-center">
                            <p className="text-gray-500 mb-4">You haven't made any investments yet.</p>
                            <a href="/farmers" className="bg-blue-900 text-white px-6 py-3 rounded-xl font-bold inline-block hover:bg-blue-800 transition shadow-lg shadow-blue-900/20">
                                Explore Farmers
                            </a>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
}
