'use client';

import { useState } from 'react';
import Link from 'next/link';
import { Menu, X, Sprout, User, LogOut } from 'lucide-react';
import { useAuth } from '@/context/AuthContext';

export default function Navbar() {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const { user, logout } = useAuth();

  const navLinks = [
    { name: 'Farmers', href: '/farmers' },
    { name: 'Investors', href: '/investors' },
    { name: 'Academy', href: '/academy' },
    { name: 'Modern Tech', href: '/modern-tech' },
  ];

  return (
    <nav className="fixed w-full z-[100] glass border-b border-brand-dark/10">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        {/* Logo */}
        <Link href="/" className="flex items-center gap-2">
          <div className="bg-brand-green p-1.5 rounded-lg">
            <Sprout className="w-6 h-6 text-white" />
          </div>
          <span className="text-xl font-bold tracking-tight text-brand-green">
            FarmEmpower
          </span>
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-8 font-semibold text-sm text-brand-muted">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              href={link.href}
              className="hover:text-brand-green transition"
            >
              {link.name}
            </Link>
          ))}

          {user ? (
            <div className="flex items-center gap-4">
              <Link href="/profile" className="flex items-center gap-4 pl-4 border-l border-brand-dark/10 group cursor-pointer">
                <div className="flex flex-col items-end">
                  <span className="text-xs font-bold text-brand-dark group-hover:text-brand-green transition-colors">Hi, {user.role === 'farmer' ? 'Farmer' : 'Investor'}</span>
                  <span className="text-[10px] text-brand-muted">{user.mobile}</span>
                </div>
              </Link>
              <button
                onClick={logout}
                className="bg-red-50 text-red-500 p-2.5 rounded-full hover:bg-red-100 transition-colors"
                title="Logout"
              >
                <LogOut size={18} />
              </button>
            </div>
          ) : (
            <Link href="/login">
              <button className="bg-emerald-800 text-white px-6 py-2.5 rounded-full hover:bg-brand-dark hover:scale-105 active:scale-95 transition-all shadow-lg hover:shadow-xl shadow-emerald-800/20 cursor-pointer">
                Login
              </button>
            </Link>
          )}
        </div>

        {/* Mobile Menu Button */}
        <button
          onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          className="md:hidden p-2 text-brand-muted"
        >
          {mobileMenuOpen ? <X className="w-7 h-7" /> : <Menu className="w-7 h-7" />}
        </button>
      </div>

      {/* Mobile Menu Dropdown */}
      {
        mobileMenuOpen && (
          <div className="absolute top-20 left-0 w-full bg-white border-b border-brand-dark/10 p-6 flex flex-col gap-4 font-bold md:hidden shadow-2xl animate-in slide-in-from-top-5 fade-in duration-200">
            {navLinks.map((link) => (
              <Link
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="text-lg py-2 text-brand-dark hover:text-brand-green"
              >
                {link.name}
              </Link>
            ))}

            {user ? (
              <div className="border-t pt-4 mt-2">
                <div className="flex items-center gap-3 mb-4">
                  <div className="bg-brand-green/10 p-2 rounded-full text-brand-green">
                    <User size={20} />
                  </div>
                  <div>
                    <div className="text-brand-dark">Logged in as {user.role}</div>
                    <div className="text-xs text-brand-muted">{user.mobile}</div>
                  </div>
                </div>
                <button
                  onClick={() => { logout(); setMobileMenuOpen(false); }}
                  className="w-full bg-red-50 text-red-600 py-4 rounded-xl flex items-center justify-center gap-2"
                >
                  <LogOut size={18} /> Logout
                </button>
              </div>
            ) : (
              <Link href="/login" onClick={() => setMobileMenuOpen(false)}>
                <button className="w-full bg-emerald-800 text-white py-4 rounded-xl mt-2">
                  Login / Sign Up
                </button>
              </Link>
            )}
          </div>
        )
      }
    </nav >
  );
}