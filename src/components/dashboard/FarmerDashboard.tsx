'use client';

import { useState, useEffect } from 'react';
import { User, MapPin, Sprout, BookOpen, Tractor, IndianRupee, Upload, Edit2 } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function FarmerDashboard({ profile, onUpdate }: { profile: any, onUpdate: any }) {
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
            {/* 1. Profile Header & Farm Details */}
            <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm relative overflow-hidden">
                <div className="absolute top-0 left-0 w-full h-32 bg-gradient-to-r from-emerald-800 to-green-600"></div>
                <div className="relative pt-12 flex flex-col md:flex-row items-end gap-6 mb-6">
                    <div className="w-32 h-32 rounded-full border-4 border-white bg-slate-100 shadow-lg flex items-center justify-center overflow-hidden">
                        {profile.profileImage ? (
                            <img src={profile.profileImage} alt="Profile" className="w-full h-full object-cover" />
                        ) : (
                            <User size={48} className="text-gray-400" />
                        )}
                    </div>
                    <div className="flex-1 mb-2">
                        <h1 className="text-3xl font-bold text-gray-900">{profile.name || 'Farmer Name'}</h1>
                        <p className="text-gray-500 flex items-center gap-1">
                            <MapPin size={16} /> {profile.farmDetails?.location || 'Location not set'}
                        </p>
                    </div>
                    <button
                        onClick={() => editMode ? handleSave() : setEditMode(true)}
                        className={`px-6 py-2 rounded-xl font-bold transition ${editMode ? 'bg-brand-green text-white' : 'bg-gray-100 text-gray-700 hover:bg-gray-200'}`}
                    >
                        {editMode ? 'Save Changes' : 'Edit Profile'}
                    </button>
                </div>

                {editMode ? (
                    <div className="grid md:grid-cols-2 gap-4 mt-8 bg-gray-50 p-6 rounded-2xl">
                        <input
                            placeholder="Full Name"
                            className="p-3 rounded-lg border"
                            value={formData.name || ''}
                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                        />
                        <input
                            placeholder="Location"
                            className="p-3 rounded-lg border"
                            value={formData.farmDetails?.location || ''}
                            onChange={e => setFormData({ ...formData, farmDetails: { ...formData.farmDetails, location: e.target.value } })}
                        />
                        <textarea
                            placeholder="Bio / Farm Description"
                            className="p-3 rounded-lg border md:col-span-2"
                            value={formData.bio || ''}
                            onChange={e => setFormData({ ...formData, bio: e.target.value })}
                        />
                    </div>
                ) : (
                    <p className="text-gray-600 max-w-3xl leading-relaxed">
                        {profile.bio || 'Add a bio to tell investors about your farm and vision.'}
                    </p>
                )}
            </div>

            <div className="grid md:grid-cols-3 gap-8">
                {/* 2. Farm Health Report */}
                <div className="md:col-span-2 bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="bg-emerald-100 p-2 rounded-lg text-brand-green"><Sprout size={24} /></div>
                        <h2 className="text-xl font-bold text-gray-900">Farm Health Report</h2>
                    </div>

                    <div className="grid grid-cols-2 gap-4 mb-6">
                        <div className="bg-green-50 p-4 rounded-2xl">
                            <div className="text-sm text-gray-500 mb-1">Soil Nitrogen</div>
                            <div className="text-2xl font-bold text-brand-green">Good</div>
                        </div>
                        <div className="bg-blue-50 p-4 rounded-2xl">
                            <div className="text-sm text-gray-500 mb-1">Moisture Level</div>
                            <div className="text-2xl font-bold text-blue-600">82%</div>
                        </div>
                    </div>

                    <div className="bg-gray-50 rounded-2xl p-6 border-2 border-dashed border-gray-200 text-center hover:border-brand-green transition group cursor-pointer">
                        <Upload className="mx-auto text-gray-400 group-hover:text-brand-green mb-2" />
                        <h3 className="font-bold text-gray-700 group-hover:text-brand-green">Upload Crop Images</h3>
                        <p className="text-sm text-gray-500">AI Analysis & Investor Updates</p>
                    </div>
                </div>

                {/* 3. Income & Financials */}
                <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="bg-yellow-100 p-2 rounded-lg text-yellow-700"><IndianRupee size={24} /></div>
                        <h2 className="text-xl font-bold text-gray-900">Income</h2>
                    </div>
                    <div className="text-center py-8">
                        <div className="text-4xl font-extrabold text-gray-900 mb-2">₹{profile.income?.current?.toLocaleString() || '0'}</div>
                        <div className="text-sm text-gray-500 bg-green-100 text-green-700 inline-block px-3 py-1 rounded-full font-bold">
                            +12% from last month
                        </div>
                    </div>
                </div>
            </div>

            <div className="grid md:grid-cols-2 gap-8">
                {/* 4. Academy Courses */}
                <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="bg-blue-100 p-2 rounded-lg text-blue-700"><BookOpen size={24} /></div>
                        <h2 className="text-xl font-bold text-gray-900">My Courses</h2>
                    </div>
                    <div className="space-y-4">
                        {(profile.courses || []).length > 0 ? profile.courses.map((c: any, i: number) => (
                            <div key={i} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl">
                                <span className="font-bold">{c.title}</span>
                                <span className="text-xs bg-green-200 text-green-800 px-2 py-1 rounded">{c.status}</span>
                            </div>
                        )) : (
                            <div className="text-center p-8 bg-gray-50 rounded-xl">
                                <p className="text-gray-500 mb-4">No active courses.</p>
                                <button className="text-brand-green font-bold text-sm hover:underline">Browse Academy</button>
                            </div>
                        )}
                    </div>
                </div>

                {/* 5. Modern Tech */}
                <div className="bg-white rounded-3xl p-8 border border-gray-100 shadow-sm">
                    <div className="flex items-center gap-3 mb-6">
                        <div className="bg-purple-100 p-2 rounded-lg text-purple-700"><Tractor size={24} /></div>
                        <h2 className="text-xl font-bold text-gray-900">Tech Requirements</h2>
                    </div>
                    <div className="space-y-4">
                        <div className="flex items-center justify-between p-4 bg-purple-50 rounded-xl border border-purple-100">
                            <div>
                                <h4 className="font-bold text-purple-900">Drone Spraying Service</h4>
                                <p className="text-xs text-purple-600">Pending Approval</p>
                            </div>
                            <button className="bg-purple-200 text-purple-800 px-3 py-1 rounded-lg text-xs font-bold">Details</button>
                        </div>
                        <button className="w-full py-3 bg-gray-100 rounded-xl text-gray-600 font-bold hover:bg-gray-200 transition">
                            + Request New Equipment
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
}
