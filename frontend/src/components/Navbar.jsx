import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { LogOut, User, Home, LayoutDashboard, Shield, Menu, X } from 'lucide-react';

const Navbar = () => {
    const { user, isAuthenticated, isAdmin, logout } = useAuth();
    const navigate = useNavigate();
    const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

    const handleLogout = () => {
        logout();
        navigate('/');
    };

    return (
        <nav className="sticky top-0 z-50 bg-[#1a5c3a] shadow-lg">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-16">
                    {/* Logo */}
                    <Link to="/" className="flex items-center space-x-2 group">
                        <div className="flex items-center justify-center w-9 h-9 rounded-lg bg-[#4ade80] group-hover:bg-[#22c55e] transition-colors">
                            <span className="text-white text-lg font-bold">P</span>
                        </div>
                        <span className="text-xl font-bold text-white">PledgeLive</span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-1">
                        <Link
                            to="/"
                            className="flex items-center space-x-1 px-4 py-2 rounded-lg text-white/90 hover:text-white hover:bg-white/10 transition-all"
                        >
                            <Home className="w-4 h-4" />
                            <span>Home</span>
                        </Link>
                        <Link
                            to="/campaigns"
                            className="px-4 py-2 rounded-lg text-white/90 hover:text-white hover:bg-white/10 transition-all"
                        >
                            Explore Causes
                        </Link>
                        <Link
                            to="/campaigns/create"
                            className="px-4 py-2 rounded-lg text-white/90 hover:text-white hover:bg-white/10 transition-all"
                        >
                            Start Fundraising
                        </Link>
                        {isAuthenticated && (
                            <Link
                                to="/dashboard"
                                className="flex items-center space-x-1 px-4 py-2 rounded-lg text-white/90 hover:text-white hover:bg-white/10 transition-all"
                            >
                                <LayoutDashboard className="w-4 h-4" />
                                <span>Dashboard</span>
                            </Link>
                        )}
                        {isAdmin && (
                            <Link
                                to="/admin"
                                className="flex items-center space-x-1 px-4 py-2 rounded-lg text-[#4ade80] hover:text-white hover:bg-white/10 transition-all font-medium"
                            >
                                <Shield className="w-4 h-4" />
                                <span>Admin</span>
                            </Link>
                        )}
                    </div>

                    {/* Auth Buttons */}
                    <div className="hidden md:flex items-center space-x-3">
                        {isAuthenticated ? (
                            <div className="flex items-center space-x-3">
                                <div className="flex items-center space-x-2 px-3 py-1.5 bg-white/10 rounded-lg">
                                    <User className="w-4 h-4 text-[#4ade80]" />
                                    <span className="text-sm font-medium text-white">{user?.name}</span>
                                </div>
                                <button
                                    onClick={handleLogout}
                                    className="flex items-center space-x-1 px-4 py-2 text-white/80 hover:text-white hover:bg-white/10 rounded-lg transition-all"
                                >
                                    <LogOut className="w-4 h-4" />
                                    <span>Logout</span>
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center space-x-3">
                                <Link
                                    to="/login"
                                    className="px-4 py-2 text-white/90 hover:text-white font-medium transition-colors"
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/register"
                                    className="px-5 py-2 bg-[#4ade80] hover:bg-[#22c55e] text-[#1a4d36] font-semibold rounded-lg transition-colors"
                                >
                                    Start Fundraising
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile menu button */}
                    <button
                        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                        className="md:hidden p-2 rounded-lg text-white hover:bg-white/10 transition-colors"
                    >
                        {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
                    </button>
                </div>

                {/* Mobile menu */}
                {mobileMenuOpen && (
                    <div className="md:hidden py-4 border-t border-white/10">
                        <div className="flex flex-col space-y-2">
                            <Link to="/" className="px-4 py-2 text-white hover:bg-white/10 rounded-lg" onClick={() => setMobileMenuOpen(false)}>
                                Home
                            </Link>
                            <Link to="/campaigns" className="px-4 py-2 text-white hover:bg-white/10 rounded-lg" onClick={() => setMobileMenuOpen(false)}>
                                Explore Causes
                            </Link>
                            <Link to="/campaigns/create" className="px-4 py-2 text-white hover:bg-white/10 rounded-lg" onClick={() => setMobileMenuOpen(false)}>
                                Start Fundraising
                            </Link>
                            {isAuthenticated && (
                                <Link to="/dashboard" className="px-4 py-2 text-white hover:bg-white/10 rounded-lg" onClick={() => setMobileMenuOpen(false)}>
                                    Dashboard
                                </Link>
                            )}
                            {isAdmin && (
                                <Link to="/admin" className="px-4 py-2 text-[#4ade80] hover:bg-white/10 rounded-lg" onClick={() => setMobileMenuOpen(false)}>
                                    Admin
                                </Link>
                            )}
                            <div className="border-t border-white/10 pt-2 mt-2">
                                {isAuthenticated ? (
                                    <button
                                        onClick={() => { handleLogout(); setMobileMenuOpen(false); }}
                                        className="w-full px-4 py-2 text-left text-white hover:bg-white/10 rounded-lg"
                                    >
                                        Logout
                                    </button>
                                ) : (
                                    <>
                                        <Link to="/login" className="block px-4 py-2 text-white hover:bg-white/10 rounded-lg" onClick={() => setMobileMenuOpen(false)}>
                                            Login
                                        </Link>
                                        <Link to="/register" className="block px-4 py-2 mt-2 bg-[#4ade80] text-[#1a4d36] font-semibold rounded-lg text-center" onClick={() => setMobileMenuOpen(false)}>
                                            Start Fundraising
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                )}
            </div>
        </nav>
    );
};

export default Navbar;
