import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const Register = () => {
    const navigate = useNavigate();
    const { register } = useAuth();
    const [formData, setFormData] = useState({
        name: '',
        email: '',
        password: '',
        confirmPassword: '',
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

        // Validate passwords match
        if (formData.password !== formData.confirmPassword) {
            setError('Passwords do not match');
            return;
        }

        // Validate password length
        if (formData.password.length < 6) {
            setError('Password must be at least 6 characters');
            return;
        }

        setLoading(true);

        try {
            await register({
                name: formData.name,
                email: formData.email,
                password: formData.password,
            });
            navigate('/dashboard');
        } catch (err) {
            setError(err.response?.data?.message || 'Failed to register');
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="min-h-screen flex flex-col" style={{ background: 'linear-gradient(180deg, #1a7a4c 0%, #2d9d5f 40%, #4cb878 70%, #6fcf8d 100%)' }}>
            {/* Top Section with Logo and Title */}
            <div className="flex flex-col items-center justify-center pt-10 pb-6 px-4">
                {/* Logo Circle */}
                <Link to="/" className="w-20 h-20 rounded-full bg-[#4ade80] flex items-center justify-center mb-6 shadow-lg hover:scale-105 transition-transform">
                    <span className="text-white text-4xl font-bold">P</span>
                </Link>
                
                {/* Sign Up Text */}
                <h1 className="text-5xl md:text-6xl font-serif italic text-white mb-2">Sign Up</h1>
                <p className="text-white/90 text-lg">Create your account</p>
            </div>

            {/* Form Section */}
            <div className="flex-1 bg-[#5dd389]/40 backdrop-blur-sm rounded-t-[40px] px-6 pt-10 pb-6">
                <form onSubmit={handleSubmit} className="max-w-md mx-auto space-y-4">
                    {/* Full Name Input */}
                    <input
                        name="name"
                        type="text"
                        required
                        value={formData.name}
                        onChange={handleChange}
                        className="w-full px-6 py-4 rounded-xl bg-[#d4f5e3] text-gray-800 placeholder-gray-500 text-lg focus:outline-none focus:ring-2 focus:ring-white/50"
                        placeholder="Full Name"
                    />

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

                    {/* Confirm Password Input */}
                    <input
                        name="confirmPassword"
                        type="password"
                        required
                        value={formData.confirmPassword}
                        onChange={handleChange}
                        className="w-full px-6 py-4 rounded-xl bg-[#d4f5e3] text-gray-800 placeholder-gray-500 text-lg focus:outline-none focus:ring-2 focus:ring-white/50"
                        placeholder="Confirm Password"
                    />

                    {/* Error Message */}
                    {error && (
                        <div className="bg-red-500/20 border border-red-400 text-white px-4 py-3 rounded-xl text-sm text-center">
                            {error}
                        </div>
                    )}

                    {/* Sign Up Button */}
                    <button
                        type="submit"
                        disabled={loading}
                        className="w-full py-4 rounded-xl bg-[#1a4d36] hover:bg-[#163d2b] text-white font-bold text-lg transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg"
                    >
                        {loading ? 'Creating Account...' : 'Sign Up'}
                    </button>
                </form>

                {/* Sign In Link */}
                <div className="text-center mt-6">
                    <Link to="/login" className="text-[#c5f7a4] hover:text-white font-semibold text-lg transition-colors">
                        Already Have An Account? Sign In
                    </Link>
                </div>
            </div>

            {/* Bottom Links */}
            <div className="bg-[#5dd389]/40 px-6 pb-6 flex justify-between items-center">
                <button className="text-white/70 hover:text-white text-sm transition-colors">
                    Terms of Service
                </button>
                <button className="text-white/70 hover:text-white text-sm transition-colors">
                    Help
                </button>
            </div>
        </div>
    );
};

export default Register;
