import { Sprout } from 'lucide-react';
import Image from 'next/image';
import Navbar from '@/components/Navbar';

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        {/* Hero Section */}
        <section className="pt-32 pb-20 px-6">
          <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-12 items-center">
            <div>
              <span className="inline-block px-4 py-1.5 bg-emerald-100 text-brand-green font-bold text-xs rounded-full mb-6 uppercase tracking-widest">
                Bridging the rural-urban divide
              </span>
              <h1 className="text-5xl md:text-7xl font-extrabold text-brand-dark leading-[1.1] mb-6">
                Invest in the <span className="text-brand-lightgreen">Future</span> of Indian Soil.
              </h1>
              <p className="text-lg text-slate-600 mb-8 max-w-lg leading-relaxed">
                Connecting hard-working farmers with visionary investors. We provide the capital, the tech, and the training to double yields and impact lives.
              </p>
              <div className="flex flex-wrap gap-4">
                <a href="#products" className="bg-emerald-900 text-white px-8 py-4 rounded-2xl font-bold text-lg hover:scale-105 active:scale-95 hover:bg-emerald-950 transition-all shadow-lg hover:shadow-xl">
                  Start Investing
                </a>
                <a href="#learning" className="bg-white border-2 border-slate-200 text-brand-dark px-8 py-4 rounded-2xl font-bold text-lg hover:bg-slate-50 transition">
                  Farmer Portal
                </a>
              </div>
            </div>
            <div className="relative">
              <div className="absolute -top-10 -left-10 w-40 h-40 bg-brand-gold opacity-20 rounded-full blur-3xl"></div>
              <img
                src="https://plus.unsplash.com/premium_photo-1674624682288-085eff4f98da?q=80&w=687&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D"
                className="rounded-[2.5rem] shadow-2xl relative z-10 w-full h-[600px] object-cover"
                alt="Indian Farming"
              />
              <div className="absolute -bottom-6 -right-6 glass p-6 rounded-3xl shadow-xl z-20 border border-white">
                <p className="text-brand-green font-bold text-2xl">10k+</p>
                <p className="text-xs font-semibold text-slate-500 uppercase tracking-tighter">Verified Farmers</p>
              </div>
            </div>
          </div>
        </section>

        {/* About Section */}
        <section id="about" className="py-20 px-6 bg-slate-50">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-extrabold mb-12 text-center md:text-left text-brand-dark">The FarmEmpower Ecosystem</h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              <div className="md:col-span-2 bg-white p-8 rounded-[2rem] bento-shadow border border-slate-100 flex flex-col justify-between group hover:shadow-xl transition-all duration-300">
                <div className="max-w-md">
                  <h3 className="text-2xl font-bold mb-4 text-emerald-900">For the Investors</h3>
                  <p className="text-slate-700 leading-relaxed font-medium">
                    Directly fund specific crop cycles. Track growth in real-time through our IoT dashboard and get a share of the harvest profits once sold.
                  </p>
                </div>
                <img
                  src="/investor.png"
                  className="w-full h-48 object-cover rounded-2xl mt-8 shadow-md"
                  alt="Investing"
                />
              </div>
              <div className="bg-emerald-900 p-8 rounded-[2rem] text-white flex flex-col justify-center text-center shadow-lg hover:bg-emerald-950 transition-colors duration-300">
                <div className="text-5xl mb-6">🤝</div>
                <h3 className="text-2xl font-bold mb-4">The Bridge</h3>
                <p className="text-emerald-100 font-medium">We remove middle-men, ensuring the farmer gets the best price and you get the best returns.</p>
              </div>
            </div>
          </div>
        </section>


        {/* Tech Section */}
        <section id="tech" className="py-24 px-6 bg-[#020617] text-white overflow-hidden">
          <div className="max-w-7xl mx-auto">

            {/* Header Section: Left Aligned with Accent */}
            <div className="mb-16">
              <div className="w-20 h-1.5 bg-emerald-500 mb-6 rounded-full"></div> {/* Visual accent line */}
              <div className="max-w-2xl">
                <h2 className="text-4xl md:text-6xl font-extrabold mb-6 leading-tight tracking-tight">
                  Modern Tech for <span className="text-emerald-400">Indian Soil</span>
                </h2>
                <p className="text-slate-400 text-lg md:text-xl leading-relaxed">
                  Affordable, rugged, and localization-focused tech built specifically for the diverse Indian landscape.
                  Empowering farmers with data they can actually use.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-4 gap-6 auto-rows-[240px]">

              {/* 1. AI Soil Sensors - Large Card */}
              <div className="md:col-span-2 md:row-span-2 relative group overflow-hidden rounded-[2.5rem] border border-emerald-500/20">
                <img
                  src="/soil.png"
                  className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-110"
                  alt="Soil Sensors"
                />
                {/* Deep Gradient for readability */}
                <div className="absolute inset-0 bg-gradient-to-t from-[#064e3b] via-[#064e3b]/80 to-transparent"></div>
                <div className="relative h-full p-10 flex flex-col justify-end">
                  <h3 className="text-3xl font-bold mb-4">AI Soil Sensors</h3>
                  <p className="text-emerald-50/80 max-w-xs text-lg">Real-time N-P-K and moisture data sent directly to the farmers phone via SMS.</p>
                  <div className="mt-6 text-6xl group-hover:translate-x-2 transition-transform">📡</div>
                </div>
              </div>

              {/* 2. Drone Imaging - Wide Card */}
              <div className="md:col-span-2 relative group overflow-hidden rounded-[2.5rem] border border-white/10">
                <img
                  src="/drone.png"
                  className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-105"
                  alt="Drones"
                />
                <div className="absolute inset-0 bg-slate-900/80 group-hover:bg-slate-900/70 transition-colors"></div>
                <div className="relative h-full p-8 flex items-center justify-between">
                  <div className="max-w-[65%]">
                    <h3 className="text-2xl font-bold mb-2">Drone Imaging</h3>
                    <p className="text-slate-300">Pest detection & health mapping via multi-spectral cameras.</p>
                  </div>
                  <div className="text-5xl group-hover:-rotate-12 transition-transform">🛸</div>
                </div>
              </div>

              {/* 3. IoT Pumps - Gold Card */}
              <div className="relative group overflow-hidden rounded-[2.5rem] border border-yellow-500/20">
                <img
                  src="/logistic.png"
                  className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-110"
                  alt="Water Management"
                />
                <div className="absolute inset-0 bg-[#d4af37]/70 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                <div className="relative h-full p-8 flex flex-col justify-end">
                  <h3 className="text-xl font-bold text-white uppercase tracking-wider">IoT Pumps</h3>
                  <p className="text-sm font-bold text-yellow-400">Save 40% water.</p>
                </div>
              </div>

              {/* 4. Smart Logistics - Emerald Card */}
              <div className="relative group overflow-hidden rounded-[2.5rem] border border-emerald-400/20">
                <img
                  src="/iot.png"
                  className="absolute inset-0 w-full h-full object-cover transition duration-700 group-hover:scale-110"
                  alt="Logistics"
                />
                <div className="absolute inset-0 bg-emerald-900/80 mix-blend-multiply"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent"></div>
                <div className="relative h-full p-8 flex flex-col justify-end">
                  <h3 className="text-xl font-bold text-white uppercase tracking-wider">Smart Logistics</h3>
                  <p className="text-sm text-emerald-300 font-medium">Farm to cold-storage tracking.</p>
                </div>
              </div>

            </div>
          </div>
        </section>

        {/* Learning Section */}
        <section id="learning" className="py-20 px-6">
          <div className="max-w-7xl mx-auto">
            <div className="text-center mb-16">
              <h2 className="text-4xl font-extrabold mb-4 text-brand-dark">The Farmer Academy</h2>
              <p className="text-slate-500">Education is the best fertilizer for growth.</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
              {/* Course Card 1 */}
              <div className="bg-white p-4 rounded-3xl border border-slate-200 hover:border-brand-lightgreen transition group">
                <img src="https://images.unsplash.com/photo-1558449028-b53a39d100fc?auto=format&fit=crop&q=80&w=400" className="w-full h-48 object-cover rounded-2xl mb-6" alt="Hydroponics" />
                <div className="px-2">
                  <span className="text-brand-lightgreen text-xs font-bold uppercase tracking-wider">Level 1</span>
                  <h3 className="text-xl font-bold mt-2 mb-3">Hydroponics 101</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">Learn soil-less farming to maximize production in smaller rural land holdings.</p>
                  <button className="w-full py-3 rounded-xl border cursor-pointer border-slate-200 font-bold group-hover:bg-emerald-900 group-hover:text-white transition">Start Course</button>
                </div>
              </div>
              {/* Course Card 2 */}
              <div className="bg-white p-4 rounded-3xl border border-slate-200 hover:border-brand-lightgreen transition group">
                <img src="https://images.unsplash.com/photo-1592982537447-7440770cbfc9?auto=format&fit=crop&q=80&w=400" className="w-full h-48 object-cover rounded-2xl mb-6" alt="Organic" />
                <div className="px-2">
                  <span className="text-brand-lightgreen text-xs font-bold uppercase tracking-wider">Advanced</span>
                  <h3 className="text-xl font-bold mt-2 mb-3">Organic Certification</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">Navigate the process of getting organic certified to increase crop value by 3x.</p>
                  <button className="w-full py-3 rounded-xl border cursor-pointer border-slate-200 font-bold group-hover:bg-emerald-900 group-hover:text-white transition">Start Course</button>
                </div>
              </div>
              {/* Course Card 3 */}
              <div className="bg-white p-4 rounded-3xl border border-slate-200 hover:border-brand-lightgreen transition group">
                <img src="https://images.unsplash.com/photo-1516253593875-bd7ba052fbc5?auto=format&fit=crop&q=80&w=400" className="w-full h-48 object-cover rounded-2xl mb-6" alt="Finance" />
                <div className="px-2">
                  <span className="text-brand-lightgreen text-xs font-bold uppercase tracking-wider">Free Course</span>
                  <h3 className="text-xl font-bold mt-2 mb-3">Digital Bookkeeping</h3>
                  <p className="text-slate-500 text-sm leading-relaxed mb-6">Master simple mobile apps to track expenses and revenue for your farm.</p>
                  <button className="w-full py-3 rounded-xl border cursor-pointer border-slate-200 font-bold group-hover:bg-emerald-900 group-hover:text-white transition">Start Course</button>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* Products/Marketplace Section
        <section id="products" className="py-20 px-6 bg-slate-100">
          <div className="max-w-7xl mx-auto">
            <h2 className="text-3xl font-extrabold mb-10 text-brand-dark">Active Investment Listings</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              <div className="bg-white rounded-[2rem] overflow-hidden border border-slate-200 shadow-sm flex flex-col">
                <div className="h-56 relative">
                  <img src="https://images.unsplash.com/photo-1656568866961-03e9dcc0fbc6?q=80&w=1470&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D" className="w-full h-full object-cover" alt="Tomato" />
                  <div className="absolute top-4 left-4 bg-brand-gold px-4 py-1 rounded-full text-xs font-bold text-brand-dark">OPEN</div>
                </div>
                <div className="p-8">
                  <div className="flex justify-between items-center mb-4">
                    <h3 className="text-xl font-bold">Premium Saffron</h3>
                    <span className="text-brand-green font-bold">₹2,50,000 Goal</span>
                  </div>
                  <p className="text-slate-500 text-sm mb-6">Location: Kashmir Valley | Expected Harvest: 4 Months</p>
                  <div className="flex items-center gap-3 border-t pt-6">
                    <img src="https://i.pravatar.cc/100?u=1" className="w-10 h-10 rounded-full" alt="Farmer" />
                    <div className="text-xs">
                      <p className="font-bold text-slate-800">Bilal Ahmed</p>
                      <p className="text-slate-500">Verified A+ Farmer</p>
                    </div>
                    <button className="ml-auto bg-emerald-700 cursor-pointer text-white px-4 py-2 rounded-lg font-bold text-sm hover:bg-emerald-900 hover:text-white transition">Invest Now</button>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section> */}

        {/* Footer */}
        <footer className="bg-brand-dark text-slate-400 py-20 px-6">
          <div className="max-w-7xl mx-auto grid md:grid-cols-4 gap-12">
            <div className="col-span-2">
              <div className="flex items-center gap-2 mb-6 text-white">
                <div className="bg-emerald-900 p-1.5 rounded-lg">
                  <Sprout className="w-5 h-5" />
                </div>
                <span className="text-xl font-bold tracking-tight text-emerald-900">FarmEmpower</span>
              </div>
              <p className="max-w-sm leading-relaxed mb-8">Building digital infrastructure for the next billion Indian farmers. Join our mission to digitize the field.</p>
              <div className="flex gap-4">
                <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-brand-green transition cursor-pointer">In</div>
                <div className="w-10 h-10 bg-white/5 rounded-full flex items-center justify-center hover:bg-brand-green transition cursor-pointer">Tw</div>
              </div>
            </div>
            <div>
              <h4 className="text-emerald-900 font-bold mb-6 uppercase text-xs tracking-widest">Platform</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-white">Investor Portal</a></li>
                <li><a href="#" className="hover:text-white">Farmer Academy</a></li>
                <li><a href="#" className="hover:text-white">Marketplace</a></li>
                <li><a href="#" className="hover:text-white">Tech Specs</a></li>
              </ul>
            </div>
            <div>
              <h4 className="text-emerald-900 font-bold mb-6 uppercase text-xs tracking-widest">Company</h4>
              <ul className="space-y-4 text-sm">
                <li><a href="#" className="hover:text-white">Our Impact</a></li>
                <li><a href="#" className="hover:text-white">Contact Us</a></li>
                <li><a href="#" className="hover:text-white">Legal & Privacy</a></li>
              </ul>
            </div>
          </div>
          <div className="max-w-7xl mx-auto border-t border-white/10 mt-20 pt-10 text-xs text-center md:text-left flex flex-col md:flex-row justify-between">
            <p>© 2025 FarmEmpower Technologies Pvt Ltd. All rights reserved.</p>
            <p className="mt-4 md:mt-0">Designed by Pratyush with ❤️</p>
          </div>
        </footer>
      </main>
    </>
  );
}