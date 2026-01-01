'use client';

import { useState } from 'react';
import { useAuth } from '@/context/AuthContext';
import { ArrowRight, Loader2, Sprout, TrendingUp, ShieldCheck, Smartphone } from 'lucide-react';
import Link from 'next/link';

export default function LoginPage() {
    const [role, setRole] = useState<'farmer' | 'investor'>('farmer');
    const [mobile, setMobile] = useState('');
    const [otp, setOtp] = useState('');
    const [step, setStep] = useState<'mobile' | 'otp'>('mobile');
    const { sendOtp, verifyOtp } = useAuth();
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState('');

    const handleSendOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        // Basic mobile validation
        if (mobile.length < 10) {
            setError('Please enter a valid mobile number');
            setLoading(false);
            return;
        }

        const res = await sendOtp(mobile);
        if (res.success) {
            setStep('otp');
        } else {
            setError(res.error || 'Failed to send OTP');
        }
        setLoading(false);
    };

    const handleVerifyOtp = async (e: React.FormEvent) => {
        e.preventDefault();
        setLoading(true);
        setError('');

        const res = await verifyOtp(mobile, otp, role);
        if (!res.success) {
            setError(res.error || 'Invalid OTP');
        }
        setLoading(false);
    };

    return (
        <div className="min-h-[calc(100vh-80px)] flex items-center justify-center p-4 md:p-8 bg-gradient-to-br from-green-50 to-emerald-100/50">
            <div className="w-full max-w-4xl bg-brand-emerald-500 rounded-3xl shadow-xl overflow-hidden flex flex-col md:flex-row animate-in fade-in zoom-in-95 duration-500">

                {/* Left Side: Visuals & Info */}
                <div className={`w-full md:w-1/2 p-8 md:p-12 text-white flex flex-col justify-between transition-colors duration-500 ${role === 'farmer' ? 'bg-emerald-900' : 'bg-blue-900'}`}>
                    <div>
                        <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-md px-4 py-2 rounded-full text-sm font-medium mb-8">
                            {role === 'farmer' ? <Sprout size={16} /> : <TrendingUp size={16} />}
                            {role === 'farmer' ? 'For Farmers' : 'For Investors'}
                        </div>
                        <h2 className="text-3xl md:text-4xl font-bold mb-4">
                            {role === 'farmer' ? 'Grow Your Future' : 'Invest in Growth'}
                        </h2>
                        <p className="text-white/80 leading-relaxed">
                            {role === 'farmer'
                                ? 'Access resources, connect with experts, and secure funding to take your farming to the next level.'
                                : 'Discover high-potential agricultural projects and empower the next generation of farming.'}
                        </p>
                    </div>

                    <div className="mt-8 space-y-4">
                        <div className="flex items-center gap-3 text-sm text-white/90">
                            <div className="bg-white/20 p-2 rounded-lg"><ShieldCheck size={18} /></div>
                            <span>Secure Verified Platform</span>
                        </div>
                        <div className="flex items-center gap-3 text-sm text-white/90">
                            <div className="bg-white/20 p-2 rounded-lg"><Smartphone size={18} /></div>
                            <span>Easy Mobile Access</span>
                        </div>
                    </div>
                </div>

                {/* Right Side: Form */}
                <div className="w-full md:w-1/2 p-8 md:p-12 bg-white relative">

                    {/* Role Toggle */}
                    <div className="flex bg-gray-100 p-1 rounded-xl mb-8">
                        <button
                            onClick={() => { setRole('farmer'); setStep('mobile'); setOtp(''); }}
                            className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${role === 'farmer' ? 'bg-white text-emerald-900 shadow-sm' : 'text-gray-500 hover:text-green-900'}`}
                        >
                            Farmer
                        </button>
                        <button
                            onClick={() => { setRole('investor'); setStep('mobile'); setOtp(''); }}
                            className={`flex-1 py-2.5 text-sm font-bold rounded-lg transition-all ${role === 'investor' ? 'bg-white text-blue-900 shadow-sm' : 'text-gray-500 hover:text-blue-900'}`}
                        >
                            Investor
                        </button>
                    </div>

                    <div className="mb-6">
                        <h3 className="text-2xl font-bold text-brand-dark mb-2">
                            {step === 'mobile' ? 'Welcome Back!' : 'Verify OTP'}
                        </h3>
                        <p className="text-brand-muted text-sm">
                            {step === 'mobile'
                                ? 'Enter your mobile number to get started.'
                                : `We sent a code to +91 ${mobile}`}
                        </p>
                    </div>

                    {error && (
                        <div className="bg-red-50 text-red-600 text-sm p-3 rounded-lg mb-4 flex items-center gap-2 animate-in slide-in-from-top-2">
                            ⚠️ {error}
                        </div>
                    )}

                    {step === 'mobile' ? (
                        <form onSubmit={handleSendOtp} className="space-y-4">
                            <div>
                                <label className="block text-sm font-medium text-brand-dark mb-1.5">Mobile Number</label>
                                <div className="relative">
                                    <span className="absolute left-4 top-1/2 -translate-y-1/2 text-gray-500 font-medium">+91</span>
                                    <input
                                        type="tel"
                                        placeholder="98765 43210"
                                        value={mobile}
                                        onChange={(e) => setMobile(e.target.value.replace(/\D/g, '').slice(0, 10))}
                                        className="w-full pl-12 pr-4 py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all"
                                        required
                                    />
                                </div>
                            </div>
                            <button
                                type="submit"
                                disabled={loading || mobile.length < 10}
                                className={`w-full py-3.5 rounded-xl text-white font-bold flex items-center justify-center gap-2 transition-all ${loading || mobile.length < 10
                                    ? 'bg-gray-300 cursor-not-allowed'
                                    : role === 'farmer' ? 'bg-emerald-900 hover:bg-emerald-800 hover:shadow-lg hover:shadow-green900/20' : 'bg-blue-900 hover:bg-blue-800 hover:shadow-lg hover:shadow-blue-900/20'
                                    }`}
                            >
                                {loading ? <Loader2 className="animate-spin" /> : 'Get OTP'}
                                {!loading && <ArrowRight size={18} />}
                            </button>
                        </form>
                    ) : (
                        <form onSubmit={handleVerifyOtp} className="space-y-4 animate-in slide-in-from-right-4">
                            <div>
                                <label className="block text-sm font-medium text-brand-dark mb-1.5">Enter OTP</label>
                                <input
                                    type="text"
                                    placeholder="• • • • • •"
                                    value={otp}
                                    onChange={(e) => setOtp(e.target.value.replace(/\D/g, '').slice(0, 6))}
                                    className="w-full text-center text-2xl tracking-[0.5em] font-bold py-3 bg-gray-50 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-brand-green/20 focus:border-brand-green transition-all"
                                    autoFocus
                                    required
                                />
                            </div>
                            <button
                                type="submit"
                                disabled={loading || otp.length < 6}
                                className={`w-full py-3.5 rounded-xl text-white font-bold flex items-center justify-center gap-2 transition-all ${loading || otp.length < 6
                                    ? 'bg-gray-300 cursor-not-allowed'
                                    : role === 'farmer' ? 'bg-green-900 hover:bg-green-800 hover:shadow-lg hover:shadow-green-900/20' : 'bg-blue-900 hover:bg-blue-800 hover:shadow-lg hover:shadow-blue-900/20'
                                    }`}
                            >
                                {loading ? <Loader2 className="animate-spin" /> : 'Verify & Login'}
                            </button>
                            <button
                                type="button"
                                onClick={() => setStep('mobile')}
                                className="w-full text-sm text-gray-500 hover:text-brand-dark mt-2"
                            >
                                Change Number
                            </button>
                        </form>
                    )}

                    <div className="mt-8 text-center text-xs text-gray-400">
                        By continuing, you agree to our Terms of Service and Privacy Policy.
                    </div>
                </div>
            </div>
        </div>
    );
}
