import { useState, useEffect } from 'react';
import { useAuth } from '../context/AuthContext';
import { campaignService } from '../services/campaignService';
import { Shield, CheckCircle, XCircle, AlertCircle, Trash2, Eye } from 'lucide-react';
import { Link, useNavigate } from 'react-router-dom';

const AdminDashboard = () => {
    const { user, isAdmin } = useAuth();
    const navigate = useNavigate();
    const [campaigns, setCampaigns] = useState([]);
    const [loading, setLoading] = useState(true);
    const [filter, setFilter] = useState('all');

    useEffect(() => {
        fetchCampaigns();
    }, []);

    const fetchCampaigns = async () => {
        setLoading(true);
        try {
            const data = await campaignService.getAllCampaigns();
            setCampaigns(data);
        } catch (error) {
            console.error('Error fetching campaigns:', error);
        } finally {
            setLoading(false);
        }
    };

    const handleVerify = async (id) => {
        if (!window.confirm('Are you sure you want to verify this campaign?')) return;
        try {
            await campaignService.verifyCampaign(id);
            setCampaigns(campaigns.map(c =>
                c._id === id ? { ...c, verified: true, status: 'active' } : c
            ));
        } catch (error) {
            console.error('Error verifying campaign:', error);
            alert('Failed to verify campaign');
        }
    };

    const handleDelete = async (id) => {
        if (!window.confirm('Are you sure you want to delete this campaign? This action cannot be undone.')) return;
        try {
            await campaignService.deleteCampaign(id);
            setCampaigns(campaigns.filter(c => c._id !== id));
        } catch (error) {
            console.error('Error deleting campaign:', error);
            alert('Failed to delete campaign');
        }
    };

    const filteredCampaigns = campaigns.filter(campaign => {
        if (filter === 'all') return true;
        if (filter === 'pending') return !campaign.verified;
        if (filter === 'verified') return campaign.verified;
        return true;
    });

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
                    {/* Title */}
                    <div className="text-center mb-8">
                        <div className="w-20 h-20 rounded-full bg-[#4ade80] flex items-center justify-center mx-auto mb-4 shadow-lg">
                            <Shield className="w-10 h-10 text-white" />
                        </div>
                        <h1 className="text-4xl md:text-5xl font-serif italic text-white mb-2">
                            Admin Portal
                        </h1>
                        <p className="text-white/90 text-lg">Manage campaigns and platform content</p>
                    </div>

                    {/* Stats Cards */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-3xl mx-auto">
                        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center">
                            <Shield className="w-8 h-8 text-white mx-auto mb-2" />
                            <p className="text-3xl font-bold text-white mb-1">{campaigns.length}</p>
                            <p className="text-white/80 text-sm">Total Campaigns</p>
                        </div>

                        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center">
                            <AlertCircle className="w-8 h-8 text-yellow-300 mx-auto mb-2" />
                            <p className="text-3xl font-bold text-white mb-1">
                                {campaigns.filter(c => !c.verified).length}
                            </p>
                            <p className="text-white/80 text-sm">Pending Review</p>
                        </div>

                        <div className="bg-white/20 backdrop-blur-sm rounded-2xl p-6 text-center">
                            <CheckCircle className="w-8 h-8 text-green-300 mx-auto mb-2" />
                            <p className="text-3xl font-bold text-white mb-1">
                                {campaigns.filter(c => c.verified).length}
                            </p>
                            <p className="text-white/80 text-sm">Verified Active</p>
                        </div>
                    </div>
                </div>
            </div>

            {/* Content Section */}
            <div className="bg-[#f0fdf4] rounded-t-[40px] min-h-[50vh] px-4 py-10">
                <div className="max-w-6xl mx-auto">
                    {/* Filter Tabs */}
                    <div className="flex justify-center mb-8">
                        <div className="bg-white rounded-xl p-1.5 shadow-sm border border-gray-200 inline-flex">
                            {['all', 'pending', 'verified'].map((tab) => (
                                <button
                                    key={tab}
                                    onClick={() => setFilter(tab)}
                                    className={`px-6 py-2.5 rounded-lg text-sm font-semibold transition-all ${
                                        filter === tab
                                            ? 'bg-[#1a4d36] text-white shadow-md'
                                            : 'text-gray-600 hover:bg-gray-100'
                                    }`}
                                >
                                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                                </button>
                            ))}
                        </div>
                    </div>

                    {/* Campaigns List */}
                    {filteredCampaigns.length > 0 ? (
                        <div className="space-y-3">
                            {filteredCampaigns.map((campaign) => (
                                <div
                                    key={campaign._id}
                                    className="bg-white rounded-2xl p-4 shadow-sm border border-gray-100 flex flex-col md:flex-row md:items-center gap-4"
                                >
                                    <img
                                        src={campaign.image}
                                        alt=""
                                        className="w-16 h-16 rounded-xl object-cover bg-gray-100 flex-shrink-0"
                                    />
                                    <div className="flex-1 min-w-0">
                                        <div className="flex items-start gap-2 mb-1">
                                            <h3 className="font-semibold text-gray-900 line-clamp-1">{campaign.title}</h3>
                                            <span
                                                className={`px-2 py-0.5 text-xs rounded-full font-medium flex-shrink-0 ${
                                                    campaign.verified
                                                        ? 'bg-green-100 text-green-700'
                                                        : 'bg-yellow-100 text-yellow-700'
                                                }`}
                                            >
                                                {campaign.verified ? 'Verified' : 'Pending'}
                                            </span>
                                        </div>
                                        <p className="text-sm text-gray-500">
                                            by {campaign.createdBy?.name || 'Unknown'} • {campaign.category}
                                        </p>
                                        <p className="text-sm text-[#1a4d36] font-semibold mt-1">
                                            Goal: ₹{campaign.goalAmount?.toLocaleString()}
                                        </p>
                                    </div>
                                    <div className="flex items-center gap-2 flex-shrink-0">
                                        <Link
                                            to={`/campaigns/${campaign._id}`}
                                            className="p-2.5 bg-gray-100 hover:bg-gray-200 rounded-xl transition-colors"
                                            title="View Campaign"
                                        >
                                            <Eye className="w-5 h-5 text-gray-600" />
                                        </Link>
                                        {!campaign.verified && (
                                            <button
                                                onClick={() => handleVerify(campaign._id)}
                                                className="px-4 py-2.5 bg-[#1a4d36] hover:bg-[#163d2b] text-white rounded-xl text-sm font-semibold transition-colors"
                                            >
                                                Approve
                                            </button>
                                        )}
                                        <button
                                            onClick={() => handleDelete(campaign._id)}
                                            className="p-2.5 bg-red-50 hover:bg-red-100 rounded-xl transition-colors"
                                            title="Delete Campaign"
                                        >
                                            <Trash2 className="w-5 h-5 text-red-500" />
                                        </button>
                                    </div>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <div className="bg-white rounded-2xl p-12 text-center shadow-sm border border-gray-100">
                            <div className="w-16 h-16 rounded-full bg-[#d4f5e3] flex items-center justify-center mx-auto mb-4">
                                <Shield className="w-8 h-8 text-[#1a4d36]" />
                            </div>
                            <p className="text-gray-600">No campaigns found matching filter</p>
                        </div>
                    )}
                </div>
            </div>
        </div>
    );
};

export default AdminDashboard;
