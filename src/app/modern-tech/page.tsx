'use client';

import Link from 'next/link';
import Image from 'next/image';


const gadgets = [
    {
        id: 1,
        name: "Smart Soil Sensor",
        description: "Monitor moisture, pH, and nutrient levels in real-time sent to your phone.",
        image: "/soil.png",
        category: "Monitoring"
    },
    {
        id: 2,
        name: "Drone Sprayer X1",
        description: "Automated aerial spraying for precise pesticide and fertilizer application.",
        image: "/drone.png",
        category: "Automation"
    },
    {
        id: 3,
        name: "Auto-Harvester Pro",
        description: "Small-scale automated harvesting robot for fruits and vegetables.",
        image: "/harvester.png",
        category: "Robotics"
    },
    {
        id: 4,
        name: "Weather Station Plus",
        description: "Localized weather forecasting to help you plan your farming activities.",
        image: "/iot.png",
        category: "Weather"
    }
];

export default function ModernTechPage() {


    return (
        <main className="min-h-screen pb-20">
            {/* Hero Section */}
            <section className="bg-slate-900 text-white py-20 relative overflow-hidden">
                {/* Abstract Background */}
                <div className="absolute inset-0 opacity-20">
                    <div className="absolute -top-20 -right-20 w-96 h-96 bg-blue-500 rounded-full blur-3xl"></div>
                    <div className="absolute bottom-0 left-0 w-72 h-72 bg-emerald-500 rounded-full blur-3xl"></div>
                </div>

                <div className="container mx-auto px-6 text-center relative z-10">
                    <span className="inline-block py-1 px-3 rounded-full bg-slate-800 text-blue-300 text-sm font-semibold mb-4 border border-slate-700">
                        Future of Farming
                    </span>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
                        Modern Tech & Gadgets
                    </h1>
                    <p className="text-xl text-slate-300 max-w-2xl mx-auto mb-10">
                        Discover cutting-edge technology designed to revolutionize agriculture.
                    </p>
                </div>
            </section>

            {/* Gadgets Grid */}
            <section className="py-20 bg-slate-50">
                <div className="container mx-auto px-6">
                    <div className="flex justify-between items-end mb-12">
                        <h2 className="text-3xl font-bold text-slate-900">Latest Innovations</h2>
                        <Link href="#" className="text-emerald-600 font-semibold hover:text-emerald-500">View All &rarr;</Link>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {gadgets.map((gadget) => (
                            <div key={gadget.id} className="bg-white rounded-xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300 group border border-slate-100">
                                <div className="relative h-48 overflow-hidden bg-slate-200">
                                    <Image
                                        src={gadget.image}
                                        alt={gadget.name}
                                        fill
                                        className="object-cover group-hover:scale-110 transition duration-500"
                                    />
                                    <div className="absolute top-3 right-3 bg-black/70 backdrop-blur-sm px-2 py-1 rounded text-xs font-medium text-white">
                                        {gadget.category}
                                    </div>
                                </div>
                                <div className="p-5">
                                    <h3 className="text-lg font-bold text-slate-900 mb-2">{gadget.name}</h3>
                                    <p className="text-slate-600 text-sm mb-4 line-clamp-2">{gadget.description}</p>
                                    <button className="w-full py-2 rounded-lg border border-slate-200 text-slate-700 font-medium text-sm hover:bg-slate-50 hover:border-emerald-500 hover:text-emerald-600 transition">
                                        Learn More
                                    </button>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

        </main>
    );
}
