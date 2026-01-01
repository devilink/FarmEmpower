import Link from 'next/link';
import Image from 'next/image';

const courses = [
    {
        id: 1,
        title: "Organic Farming Basics",
        description: "Learn the fundamentals of organic farming, soil health, and sustainable practices.",
        thumbnail: "/soil.png",
        level: "Beginner",
        duration: "4 Weeks"
    },
    {
        id: 2,
        title: "Modern Irrigation Techniques",
        description: "Master efficient water management with drip and sprinkler irrigation systems.",
        thumbnail: "/iot.png",
        level: "Intermediate",
        duration: "3 Weeks"
    },
    {
        id: 3,
        title: "Crop Disease Management",
        description: "Identify and treat common crop diseases to maximize your yield.",
        thumbnail: "/drone.png",
        level: "Advanced",
        duration: "6 Weeks"
    }
];

export default function AcademyPage() {
    return (
        <main className="min-h-screen pb-20">
            {/* Hero Section */}
            <section className="bg-emerald-900 text-white py-20">
                <div className="container mx-auto px-6 text-center">
                    <span className="inline-block py-1 px-3 rounded-full bg-emerald-800 text-emerald-300 text-sm font-semibold mb-4 border border-emerald-700">
                        Education for Growth
                    </span>
                    <h1 className="text-4xl md:text-5xl font-bold mb-6 leading-tight">
                        Farmer Academy
                    </h1>
                    <p className="text-xl text-emerald-100 max-w-2xl mx-auto mb-10">
                        Empower yourself with knowledge. Learn the latest agricultural techniques and improve your yield.
                    </p>
                    <div className="flex justify-center gap-4">
                        <button className="bg-emerald-500 hover:bg-emerald-400 text-white font-semibold py-3 px-8 rounded-full transition shadow-lg shadow-emerald-900/20">
                            Browse Courses
                        </button>
                    </div>
                </div>
            </section>

            {/* Courses Grid */}
            <section className="py-20 bg-slate-50">
                <div className="container mx-auto px-6">
                    <h2 className="text-3xl font-bold text-slate-900 mb-12 text-center">Featured Courses</h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                        {courses.map((course) => (
                            <div key={course.id} className="bg-white rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition border border-slate-100 group">
                                <div className="relative h-48 overflow-hidden">
                                    <Image
                                        src={course.thumbnail}
                                        alt={course.title}
                                        fill
                                        className="object-cover group-hover:scale-105 transition duration-500"
                                    />
                                    <div className="absolute top-4 left-4 bg-white/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-semibold text-emerald-700">
                                        {course.level}
                                    </div>
                                </div>
                                <div className="p-6">
                                    <h3 className="text-xl font-bold text-slate-900 mb-2">{course.title}</h3>
                                    <p className="text-slate-600 mb-4 line-clamp-2">{course.description}</p>
                                    <div className="flex items-center justify-between pt-4 border-t border-slate-50">
                                        <span className="text-sm text-slate-500 flex items-center gap-1">
                                            <svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><circle cx="12" cy="12" r="10" /><polyline points="12 6 12 12 16 14" /></svg>
                                            {course.duration}
                                        </span>
                                        <button className="text-emerald-600 font-semibold text-sm hover:text-emerald-500">
                                            Enroll Now &rarr;
                                        </button>
                                    </div>
                                </div>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20">
                <div className="container mx-auto px-6">
                    <div className="bg-emerald-50 rounded-3xl p-8 md:p-12 flex flex-col md:flex-row items-center justify-between gap-8 border border-emerald-100">
                        <div className="md:w-2/3">
                            <h2 className="text-3xl font-bold text-emerald-900 mb-4">Start Learning Today</h2>
                            <p className="text-emerald-700 text-lg">
                                Join thousands of farmers improving their livelihoods through education.
                            </p>
                        </div>
                        <div className="md:w-1/3 flex justify-center md:justify-end">
                            <button className="bg-emerald-600 hover:bg-emerald-500 text-white font-semibold py-4 px-8 rounded-full transition shadow-lg shadow-emerald-200">
                                Register for Free
                            </button>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}
