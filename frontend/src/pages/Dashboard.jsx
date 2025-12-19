import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { donationService } from '../services/donationService';
import { campaignService } from '../services/campaignService';
import { Heart, TrendingUp, Calendar, Plus, Clock, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Dashboard = () => {
    const { user } = useAuth();
    const [donations, setDonations] = useState([]);
    const [stats, setStats] = useState({ totalDonations: 0, totalAmount: 0 });
    const [userCampaigns, setUserCampaigns] = useState([]);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        fetchDashboardData();
    }, []);

    const fetchDashboardData = async () => {
        try {
            const [donationsData, statsData, campaignsData] = await Promise.all([
                donationService.getUserDonations(),
                donationService.getDonationStats(),
                campaignService.getAllCampaigns(),
            ]);

            setDonations(donationsData);
            setStats(statsData);

            // Filter campaigns created by user
            const myCampaigns = campaignsData.filter(
                (c) => c.createdBy?._id === user._id
            );
            setUserCampaigns(myCampaigns);
        } catch (error) {
            console.error('Error fetching dashboard data:', error);
        } finally {
            setLoading(false);
        }
    };

    if (loading) {
        return (
            <div className="min-h-screen flex items-center justify-center" style={{ background: 'linear-gradient(180deg, #1a7a4c 0%, #2d9d5f 50%, #4cb878 100%)' }}>
                <div className="w-12 h-12 border-4 border-white border-t-transparent rounded-full animate-spin" />
            </div>
        );
    }

    return (
        <div className="min-h-screen" style={{ background: 'linear-gradient(180deg, #1a7a4c 0%, #2d9d5f 40%, #4cb878 70%, #6fcf8d 100%)' }}>
            {/* Header Section */}
            <div className="pt-8 pb-12 px-4">
                <div className="max-w-6xl mx-auto">
                    {/* Welcome */}
                    <div className="text-center mb-8">
                        <div className="w-20 h-20 rounded-full bg-[#4ade80] flex items-center justify-center mx-auto mb-4 shadow-lg">
                            <span className="text-white text-3xl font-bold">{user?.name?.charAt(0).toUpperCase()}</span>
                        </div>
                        <h1 className="text-4xl md:text-5xl font-serif italic text-white mb-2">
                            Welcome back
                        </h1>
                        <p className="text-white/90 text-xl">{user?.name}</p>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
                        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center">
                            <Heart className="w-8 h-8 text-white mx-auto mb-2" />
                            <p className="text-3xl font-bold text-white mb-1">
                                ₹{stats.totalAmount?.toLocaleString() || 0}
                            </p>
                            <p className="text-white/80 text-sm">Total Donated</p>
                        </div>

                        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center">
                            <TrendingUp className="w-8 h-8 text-white mx-auto mb-2" />
                            <p className="text-3xl font-bold text-white mb-1">
                                {stats.totalDonations || 0}
                            </p>
                            <p className="text-white/80 text-sm">Campaigns Supported</p>
                        </div>

                        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center">
                            <Calendar className="w-8 h-8 text-white mx-auto mb-2" />
                            <p className="text-3xl font-bold text-white mb-1">
                                {userCampaigns.length}
                            </p>
                            <p className="text-white/80 text-sm">My Campaigns</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="bg-[#f0fdf4] rounded-t-[40px] min-h-[50vh] px-4 py-10">
                <div className="max-w-6xl mx-auto">
                    {/* Quick Actions */}
                    <div className="flex flex-wrap gap-3 justify-center mb-10">
                        <Link
                            to="/campaigns/create"
                            className="flex items-center gap-2 bg-[#1a4d36] hover:bg-[#163d2b] text-white px-6 py-3 rounded-xl font-semibold transition-colors shadow-lg"
                        >
                            <Plus className="w-5 h-5" />
                            Create Campaign
                        </Link>
                        <Link
                            to="/campaigns"
                            className="flex items-center gap-2 bg-white hover:bg-gray-50 text-[#1a4d36] px-6 py-3 rounded-xl font-semibold transition-colors shadow-lg border border-gray-200"
                        >
                            Explore Causes
                            <ArrowRight className="w-5 h-5" />
                        </Link>
                    </div>

                    {/* My Campaigns */}
                    {userCampaigns.length > 0 && (
                        <div className="mb-10">
                            <h2 className="text-2xl font-bold text-[#1a4d36] mb-4 px-2">My Campaigns</h2>
                            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
                                {userCampaigns.map((campaign) => (
                                    <Link
                                        key={campaign._id}
                                        to={`/campaigns/${campaign._id}`}
                                        className="bg-white rounded-2xl p-5 shadow-sm hover:shadow-md transition-shadow border border-gray-100"
                                    >
                                        <div className="flex items-start justify-between mb-3">
                                            <h3 className="font-semibold text-gray-900 line-clamp-1">{campaign.title}</h3>
                                            <span
                                                className={`px-2 py-1 text-xs rounded-full font-medium ${
                                                    campaign.verified
                                                        ? 'bg-green-100 text-green-700'
                                                        : 'bg-yellow-100 text-yellow-700'
                                                }`}
                                            >
                                                {campaign.verified ? 'Verified' : 'Pending'}
                                            </span>
                                        </div>
                                        <div className="mb-3">
                                            <div className="flex justify-between text-sm mb-1">
                                                <span className="text-gray-600">₹{campaign.currentAmount?.toLocaleString()}</span>
                                                <span className="text-gray-400">₹{campaign.goalAmount?.toLocaleString()}</span>
                                            </div>
                                            <div className="w-full bg-gray-200 rounded-full h-2">
                                                <div
                                                    className="bg-[#4ade80] h-full rounded-full transition-all"
                                                    style={{
                                                        width: `${Math.min(
                                                            (campaign.currentAmount / campaign.goalAmount) * 100,
                                                            100
                                                        )}%`,
                                                    }}
                                                />
                                            </div>
                                        </div>
                                        <p className="text-sm text-gray-500">
                                            {Math.round((campaign.currentAmount / campaign.goalAmount) * 100)}% funded
                                        </p>
                                    </Link>
                                ))}
                            </div>
                        </div>
                    )}

                    {/* Donation History */}
                    <div>
                        <h2 className="text-2xl font-bold text-[#1a4d36] mb-4 px-2">Donation History</h2>
                        {donations.length > 0 ? (
                            <div className="space-y-3">
                                {donations.map((donation) => (
                                    <div
                                        key={donation._id}
                                        className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex items-center gap-4"
                                    >
                                        <img
                                            src={donation.campaign?.image}
                                            alt={donation.campaign?.title}
                                            className="w-14 h-14 rounded-xl object-cover bg-gray-100"
                                        />
                                        <div className="flex-1 min-w-0">
                                            <Link
                                                to={`/campaigns/${donation.campaign?._id}`}
                                                className="font-semibold text-gray-900 hover:text-[#1a4d36] line-clamp-1"
                                            >
                                                {donation.campaign?.title}
                                            </Link>
                                            <div className="flex items-center gap-2 text-sm text-gray-500">
                                                <Clock className="w-3 h-3" />
                                                {new Date(donation.createdAt).toLocaleDateString()}
                                            </div>
                                        </div>
                                        <div className="text-right">
                                            <p className="font-bold text-[#1a4d36]">₹{donation.amount?.toLocaleString()}</p>
                                            <p className="text-xs text-gray-400 font-mono">{donation.transactionId?.slice(0, 12)}...</p>
                                        </div>
                                    </div>
                                ))}
                            </div>
                        ) : (
                            <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
                                <div className="w-16 h-16 rounded-full bg-[#d4f5e3] flex items-center justify-center mx-auto mb-4">
                                    <Heart className="w-8 h-8 text-[#1a4d36]" />
                                </div>
                                <p className="text-gray-600 mb-4">You haven't made any donations yet</p>
                                <Link
                                    to="/campaigns"
                                    className="inline-flex items-center gap-2 bg-[#1a4d36] hover:bg-[#163d2b] text-white px-6 py-3 rounded-xl font-semibold transition-colors"
                                >
                                    Browse Campaigns
                                    <ArrowRight className="w-4 h-4" />
                                </Link>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Dashboard;
