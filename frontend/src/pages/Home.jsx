import { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { campaignService } from '../services/campaignService';
import CampaignCard from '../components/CampaignCard';
import { ArrowRight, Zap, Shield, Users, TrendingUp, Sparkles } from 'lucide-react';

const Home = () => {
    const [campaigns, setCampaigns] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchCampaigns();
    }, []);

    const fetchCampaigns = async () => {
        try {
            const data = await campaignService.getAllCampaigns({ verified: true, status: 'active' });
            setCampaigns(data.slice(0, 3));
        } catch (error) {
            console.error('Error fetching campaigns:', error);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen bg-gray-50">
            {/* Hero Section */}
            <div className="relative overflow-hidden" style={{ background: 'linear-gradient(135deg, #0f2d1f 0%, #1a5c3a 50%, #2d7a4e 100%)' }}>
                {/* Decorative circles */}
                <div className="absolute top-20 right-10 w-72 h-72 bg-[#4ade80]/10 rounded-full blur-3xl" />
                <div className="absolute bottom-10 left-10 w-96 h-96 bg-[#22c55e]/10 rounded-full blur-3xl" />
                
                <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24 md:py-32">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-2 px-4 py-2 bg-white/10 backdrop-blur-sm rounded-full text-[#4ade80] text-sm font-medium mb-6">
                            <Sparkles className="w-4 h-4" />
                            Real-time crowdfunding platform
                        </div>
                        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight">
                            Turn Your Vision Into{' '}
                            <span className="text-[#4ade80]">Reality</span>
                        </h1>
                        <p className="text-lg md:text-xl text-white/70 mb-10 leading-relaxed max-w-2xl">
                            PledgeLive connects dreamers with supporters. Launch campaigns, track progress in real-time, and watch your goals come to life with the power of community.
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link
                                to="/campaigns"
                                className="group inline-flex items-center justify-center gap-2 bg-[#4ade80] hover:bg-[#22c55e] text-[#0f2d1f] px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 shadow-lg shadow-[#4ade80]/25"
                            >
                                Explore Campaigns
                                <ArrowRight className="w-5 h-5 group-hover:translate-x-1 transition-transform" />
                            </Link>
                            <Link
                                to="/campaigns/create"
                                className="inline-flex items-center justify-center gap-2 bg-white/10 hover:bg-white/20 text-white px-8 py-4 rounded-2xl font-bold text-lg transition-all duration-300 backdrop-blur-sm border border-white/20"
                            >
                                Start Fundraising
                            </Link>
                        </div>
                    </div>
                </div>
            </div>

            {/* Stats Bar */}
            <div className="relative -mt-8 z-20 max-w-5xl mx-auto px-4">
                <div className="bg-white rounded-3xl shadow-xl border border-gray-100 p-2">
                    <div className="grid grid-cols-1 md:grid-cols-3">
                        <div className="py-6 px-8 text-center md:border-r border-gray-100">
                            <div className="text-3xl md:text-4xl font-bold text-[#1a4d36] mb-1">₹25Cr+</div>
                            <div className="text-gray-500 font-medium">Funds Raised</div>
                        </div>
                        <div className="py-6 px-8 text-center md:border-r border-gray-100">
                            <div className="text-3xl md:text-4xl font-bold text-[#1a4d36] mb-1">5,000+</div>
                            <div className="text-gray-500 font-medium">Active Campaigns</div>
                        </div>
                        <div className="py-6 px-8 text-center">
                            <div className="text-3xl md:text-4xl font-bold text-[#1a4d36] mb-1">100K+</div>
                            <div className="text-gray-500 font-medium">Happy Backers</div>
                        </div>
                    </div>
                </div>
            </div>

            {/* Features Section */}
            <section className="py-24">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center mb-16">
                        <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
                            Why Choose PledgeLive?
                        </h2>
                        <p className="text-gray-600 text-lg max-w-2xl mx-auto">
                            Built for transparency, speed, and impact
                        </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                        {[
                            { icon: Zap, title: 'Real-Time Updates', desc: 'Watch donations flow in live as your campaign gains momentum' },
                            { icon: Shield, title: 'Verified Campaigns', desc: 'Every campaign is reviewed to ensure authenticity and trust' },
                            { icon: Users, title: 'Community Driven', desc: 'Join a network of changemakers supporting each other' },
                            { icon: TrendingUp, title: 'Track Progress', desc: 'Detailed analytics and insights for campaign creators' },
                        ].map((feature, i) => (
                            <div key={i} className="group p-6 bg-white rounded-2xl border border-gray-100 hover:border-[#4ade80]/50 hover:shadow-lg transition-all duration-300">
                                <div className="w-12 h-12 rounded-xl bg-[#4ade80]/10 flex items-center justify-center mb-4 group-hover:bg-[#4ade80] transition-colors">
                                    <feature.icon className="w-6 h-6 text-[#1a4d36] group-hover:text-white transition-colors" />
                                </div>
                                <h3 className="font-semibold text-gray-900 mb-2">{feature.title}</h3>
                                <p className="text-gray-500 text-sm">{feature.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Campaigns Section */}
            <section className="py-20 bg-gradient-to-b from-gray-50 to-white">
                <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="flex flex-col md:flex-row md:items-end justify-between mb-12">
                        <div>
                            <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-3">
                                Trending Campaigns
                            </h2>
                            <p className="text-gray-600">Support causes that are making waves right now</p>
                        </div>
                        <Link
                            to="/campaigns"
                            className="mt-4 md:mt-0 inline-flex items-center gap-2 text-[#1a4d36] font-semibold hover:gap-3 transition-all"
                        >
                            View all campaigns
                            <ArrowRight className="w-4 h-4" />
                        </Link>
                    </div>

                    {loading ? (
                        <div className="flex justify-center py-20">
                            <div className="w-12 h-12 border-4 border-[#4ade80] border-t-transparent rounded-full animate-spin" />
                        </div>
                    ) : campaigns.length > 0 ? (
                        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
                            {campaigns.map((campaign) => (
                                <CampaignCard key={campaign._id} campaign={campaign} />
                            ))}
                        </div>
                    ) : (
                        <div className="text-center py-16 bg-white rounded-2xl border border-gray-100">
                            <div className="w-16 h-16 rounded-full bg-[#4ade80]/10 flex items-center justify-center mx-auto mb-4">
                                <Sparkles className="w-8 h-8 text-[#1a4d36]" />
                            </div>
                            <h3 className="text-xl font-semibold text-gray-900 mb-2">No campaigns yet</h3>
                            <p className="text-gray-500 mb-6">Be the first to start a campaign!</p>
                            <Link
                                to="/campaigns/create"
                                className="inline-flex items-center gap-2 bg-[#1a4d36] hover:bg-[#163d2b] text-white px-6 py-3 rounded-xl font-semibold transition-colors"
                            >
                                Create Campaign
                                <ArrowRight className="w-4 h-4" />
                            </Link>
                        </div>
                    )}
                </div>
            </section>

            {/* CTA Section */}
            <section className="py-20">
                <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="relative overflow-hidden rounded-3xl p-10 md:p-16" style={{ background: 'linear-gradient(135deg, #1a4d36 0%, #2d7a4e 100%)' }}>
                        <div className="absolute top-0 right-0 w-64 h-64 bg-[#4ade80]/20 rounded-full blur-3xl" />
                        <div className="relative z-10 text-center">
                            <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
                                Have a cause worth fighting for?
                            </h2>
                            <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
                                Launch your campaign in minutes and start receiving support from people who believe in your mission.
                            </p>
                            <Link
                                to="/campaigns/create"
                                className="inline-flex items-center gap-2 bg-white hover:bg-gray-100 text-[#1a4d36] px-8 py-4 rounded-2xl font-bold text-lg transition-colors"
                            >
                                Get Started Free
                                <ArrowRight className="w-5 h-5" />
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Home;
