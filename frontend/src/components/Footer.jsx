import { Link } from 'react-router-dom';
import { Mail, Github, Twitter, Instagram, Linkedin, ArrowUpRight, Sparkles } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="relative overflow-hidden">
            {/* Gradient Background */}
            <div className="absolute inset-0 bg-gradient-to-br from-[#0f2d1f] via-[#1a4d36] to-[#0d261a]" />
            
            {/* Decorative Elements */}
            <div className="absolute top-0 left-1/4 w-96 h-96 bg-[#4ade80]/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 right-1/4 w-80 h-80 bg-[#22c55e]/5 rounded-full blur-3xl" />
            
            {/* Main Content */}
            <div className="relative z-10">
                {/* CTA Section */}
                <div className="border-b border-white/10">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                        <div className="flex flex-col lg:flex-row items-center justify-between gap-8">
                            <div className="text-center lg:text-left">
                                <h3 className="text-3xl md:text-4xl font-bold text-white mb-3">
                                    Ready to make an impact?
                                </h3>
                                <p className="text-white/60 text-lg">
                                    Start your fundraising journey today
                                </p>
                            </div>
                            <Link
                                to="/campaigns/create"
                                className="group flex items-center gap-2 px-8 py-4 bg-[#4ade80] hover:bg-[#22c55e] text-[#0f2d1f] font-bold rounded-2xl transition-all duration-300 shadow-lg shadow-[#4ade80]/20 hover:shadow-[#4ade80]/40"
                            >
                                <Sparkles className="w-5 h-5" />
                                Start a Campaign
                                <ArrowUpRight className="w-5 h-5 group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform" />
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Links Section */}
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12">
                        {/* Brand */}
                        <div className="lg:col-span-1">
                            <div className="flex items-center space-x-3 mb-6">
                                <div className="flex items-center justify-center w-12 h-12 rounded-2xl bg-gradient-to-br from-[#4ade80] to-[#22c55e] shadow-lg">
                                    <span className="text-white text-2xl font-bold">P</span>
                                </div>
                                <span className="text-2xl font-bold text-white">PledgeLive</span>
                            </div>
                            <p className="text-white/50 leading-relaxed text-sm">
                                Empowering changemakers worldwide. We connect passionate individuals with meaningful causes, enabling real-time fundraising that transforms lives and builds stronger communities.
                            </p>
                        </div>

                        {/* Platform */}
                        <div>
                            <h4 className="text-white font-semibold mb-6 flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-[#4ade80]" />
                                Platform
                            </h4>
                            <ul className="space-y-4">
                                {[
                                    { to: '/campaigns', label: 'Browse Campaigns' },
                                    { to: '/campaigns/create', label: 'Create Campaign' },
                                    { to: '/dashboard', label: 'Your Dashboard' },
                                ].map((link) => (
                                    <li key={link.to}>
                                        <Link 
                                            to={link.to} 
                                            className="text-white/50 hover:text-[#4ade80] transition-colors duration-200 text-sm flex items-center gap-2 group"
                                        >
                                            <span className="w-0 group-hover:w-2 h-px bg-[#4ade80] transition-all duration-200" />
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Resources */}
                        <div>
                            <h4 className="text-white font-semibold mb-6 flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-[#4ade80]" />
                                Resources
                            </h4>
                            <ul className="space-y-4">
                                {[
                                    { to: '/', label: 'How It Works' },
                                    { to: '/', label: 'Success Stories' },
                                    { to: '/', label: 'FAQs' },
                                ].map((link, i) => (
                                    <li key={i}>
                                        <Link 
                                            to={link.to} 
                                            className="text-white/50 hover:text-[#4ade80] transition-colors duration-200 text-sm flex items-center gap-2 group"
                                        >
                                            <span className="w-0 group-hover:w-2 h-px bg-[#4ade80] transition-all duration-200" />
                                            {link.label}
                                        </Link>
                                    </li>
                                ))}
                            </ul>
                        </div>

                        {/* Connect */}
                        <div>
                            <h4 className="text-white font-semibold mb-6 flex items-center gap-2">
                                <div className="w-1.5 h-1.5 rounded-full bg-[#4ade80]" />
                                Connect
                            </h4>
                            <a 
                                href="mailto:hello@pledgelive.org" 
                                className="text-white/50 hover:text-[#4ade80] transition-colors duration-200 text-sm flex items-center gap-2 mb-6"
                            >
                                <Mail className="w-4 h-4" />
                                hello@pledgelive.org
                            </a>
                            <div className="flex gap-3">
                                {[
                                    { icon: Twitter, href: '#' },
                                    { icon: Instagram, href: '#' },
                                    { icon: Linkedin, href: '#' },
                                    { icon: Github, href: '#' },
                                ].map((social, i) => (
                                    <a
                                        key={i}
                                        href={social.href}
                                        className="w-10 h-10 flex items-center justify-center rounded-xl bg-white/5 hover:bg-[#4ade80] text-white/60 hover:text-[#0f2d1f] transition-all duration-300 hover:scale-110"
                                    >
                                        <social.icon className="w-4 h-4" />
                                    </a>
                                ))}
                            </div>
                        </div>
                    </div>
                </div>

                {/* Bottom Bar */}
                <div className="border-t border-white/10">
                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
                        <div className="flex flex-col md:flex-row justify-between items-center gap-4">
                            <p className="text-white/40 text-sm">
                                © {new Date().getFullYear()} PledgeLive. Empowering change, one pledge at a time.
                            </p>
                            <div className="flex items-center gap-6 text-sm">
                                <Link to="/" className="text-white/40 hover:text-white/70 transition-colors">
                                    Privacy Policy
                                </Link>
                                <Link to="/" className="text-white/40 hover:text-white/70 transition-colors">
                                    Terms of Service
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
