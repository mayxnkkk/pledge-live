import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Login = () => {
    const navigate = useNavigate();
    const { login } = useAuth();
    const [formData, setFormData] = useState({
        email: '',
        password: '',
    });
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);

    const handleChange = (e) => {
        setFormData({
            ...formData,
            [e.target.name]: e.target.value,
        });
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError('');
        setLoading(true);

        try {
            await login(formData);
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to login');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col" style={{ background: 'linear-gradient(180deg, #1a7a4c 0%, #2d9d5f 40%, #4cb878 70%, #6fcf8d 100%)' }}>
            {/* Top Section with Logo and Welcome */}
            <div className="flex-1 flex flex-col items-center justify-center pt-12 pb-8 px-4">
                {/* Logo Circle */}
                <Link to="/" className="w-20 h-20 rounded-full bg-[#4ade80] flex items-center justify-center mb-8 shadow-lg">
                    <span className="text-white text-4xl font-bold">P</span>
                </Link>
                
                {/* Welcome Text */}
                <h1 className="text-5xl md:text-6xl font-serif italic text-white mb-3">Welcome</h1>
                <p className="text-white/90 text-lg">Sign in to continue</p>
            </div>

            {/* Form Section */}
            <div className="bg-[#5dd389]/40 backdrop-blur-sm rounded-t-[40px] px-6 pt-12 pb-8">
                <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-5">
                    {/* Email Input */}
                    <input
                        name="email"
                        type="email"
                        required
                        value={formData.email}
                        onChange={handleChange}
                        className="w-full px-6 py-4 rounded-xl bg-[#d4f5e3] text-gray-800 placeholder-gray-500 text-lg focus:outline-none focus:ring-2 focus:ring-white/50"
                        placeholder="Email"
                    />

                    {/* Password Input */}
                    <input
                        name="password"
                        type="password"
                        required
                        value={formData.password}
                        onChange={handleChange}
                        className="w-full px-6 py-4 rounded-xl bg-[#d4f5e3] text-gray-800 placeholder-gray-500 text-lg focus:outline-none focus:ring-2 focus:ring-white/50"
                        placeholder="Password"
                    />

                    {/* Error Message */}
                    {error && (
                        <div className="bg-red-500/20 border border-red-400 text-white px-4 py-3 rounded-xl text-sm text-center">
                            {error}
                        </div>
                    )}

                    {/* Sign In Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 rounded-xl bg-[#1a4d36] hover:bg-[#163d2b] text-white font-bold text-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                    >
                        {loading ? 'Signing In...' : 'Sign In'}
                    </button>
                </form>

                {/* Create Account Link */}
                <div className="text-center mt-8">
                    <Link to="/register" className="text-[#c5f7a4] hover:text-white font-semibold text-lg transition-colors">
                        Create An Account
                    </Link>
                </div>
            </div>

            {/* Bottom Links */}
            <div className="bg-[#5dd389]/40 px-6 pb-6 flex justify-between items-center">
                <button className="text-white/70 hover:text-white text-sm transition-colors">
                    Forgot Password?
                </button>
                <button className="text-white/70 hover:text-white text-sm transition-colors">
                    Help
                </button>
            </div>
        </div>
    );
};

export default Login;
