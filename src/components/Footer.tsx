import Link from 'next/link';

const Footer = () => {
    return (
        <footer className="bg-slate-900 text-slate-300 py-12 mt-auto">
            <div className="container mx-auto px-6 grid grid-cols-1 md:grid-cols-4 gap-8">
                {/* Brand */}
                <div>
                    <h3 className="text-2xl font-bold text-white mb-4">FarmEmpower</h3>
                    <p className="text-sm">
                        Empowering farmers, connecting investors, and cultivating the future of agriculture.
                    </p>
                </div>

                {/* Quick Links */}
                <div>
                    <h4 className="text-lg font-semibold text-white mb-4">Quick Links</h4>
                    <ul className="space-y-2">
                        <li><Link href="/" className="hover:text-emerald-400 transition">Home</Link></li>
                        <li><Link href="/farmers" className="hover:text-emerald-400 transition">Farmers</Link></li>
                        <li><Link href="/investors" className="hover:text-emerald-400 transition">Investors</Link></li>
                        <li><Link href="/academy" className="hover:text-emerald-400 transition">Academy</Link></li>
                        <li><Link href="/modern-tech" className="hover:text-emerald-400 transition">Modern Tech</Link></li>
                    </ul>
                </div>

                {/* Community */}
                <div>
                    <h4 className="text-lg font-semibold text-white mb-4">Community</h4>
                    <ul className="space-y-2">
                        <li><Link href="#" className="hover:text-emerald-400 transition">Events</Link></li>
                        <li><Link href="#" className="hover:text-emerald-400 transition">Blog</Link></li>
                        <li><Link href="#" className="hover:text-emerald-400 transition">Forum</Link></li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h4 className="text-lg font-semibold text-white mb-4">Contact Us</h4>
                    <p className="text-sm mb-2">Email: support@farmempower.com</p>
                    <p className="text-sm">Phone: +91 123 456 7890</p>
                </div>
            </div>
            <div className="border-t border-slate-800 mt-8 pt-8 text-center text-sm">
                <p>&copy; {new Date().getFullYear()} FarmEmpower. All rights reserved.</p>
            </div>
        </footer>
    );
};

export default Footer;
