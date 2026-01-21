import React, { useState, useEffect } from 'react';
import { FaBars, FaTimes, FaUserCircle, FaGlobe, FaChevronDown } from 'react-icons/fa';
import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { motion, AnimatePresence } from 'framer-motion';

const Navbar = () => {
    const [isOpen, setIsOpen] = useState(false);
    const [scrolled, setScrolled] = useState(false);
    const location = useLocation();
    const { user, logout } = useAuth();
    const isHome = location.pathname === '/';

    useEffect(() => {
        const handleScroll = () => {
            setScrolled(window.scrollY > 20);
        };
        window.addEventListener('scroll', handleScroll);
        return () => window.removeEventListener('scroll', handleScroll);
    }, []);

    // Dynamic classes based on scroll and page
    const navBackground = scrolled || !isHome
        ? "bg-white/80 backdrop-blur-md border-b border-gray-200 shadow-sm"
        : "bg-transparent border-b border-white/10";

    const textColor = scrolled || !isHome ? 'text-gray-800' : 'text-white';
    const logoText = scrolled || !isHome ? 'text-gray-900' : 'text-white';
    const mobileMenuBg = "bg-white/95 backdrop-blur-xl border-t border-gray-100";

    const navLinks = [
        { path: '/', label: 'Home' },
        { path: '/destinations', label: 'Destinations' },
        { path: '/tours', label: 'Tours' },
        { path: '/about', label: 'About' },
        { path: '/contact', label: 'Contact' }
    ];

    return (
        <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${navBackground}`}>
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">

                    {/* Logo Section */}
                    <Link to="/" className="flex items-center gap-2 group z-50">
                        <motion.div
                            whileHover={{ rotate: 360 }}
                            transition={{ duration: 0.7, ease: "easeInOut" }}
                            className="w-10 h-10 bg-gradient-to-tr from-primary to-secondary rounded-xl flex items-center justify-center shadow-lg"
                        >
                            <FaGlobe className="text-white text-xl" />
                        </motion.div>
                        <span className={`text-2xl font-black tracking-tight ${logoText} group-hover:opacity-80 transition-opacity`}>
                            Trawwel<span className="text-primary">.</span>
                        </span>
                    </Link>

                    {/* Desktop Navigation */}
                    <div className="hidden md:flex items-center space-x-1">
                        {navLinks.map((link) => {
                            const isActive = location.pathname === link.path;
                            return (
                                <Link
                                    key={link.path}
                                    to={link.path}
                                    className={`relative px-4 py-2 rounded-full text-sm font-medium transition-all duration-300 group ${isActive
                                            ? 'text-primary'
                                            : `${textColor} hover:text-primary`
                                        }`}
                                >
                                    {link.label}
                                    {isActive && (
                                        <motion.div
                                            layoutId="navbar-indicator"
                                            className="absolute bottom-1.5 left-4 right-4 h-0.5 bg-primary rounded-full"
                                            transition={{ type: "spring", stiffness: 380, damping: 30 }}
                                        />
                                    )}
                                    <span className="absolute inset-0 rounded-full bg-primary/5 scale-0 group-hover:scale-100 transition-transform duration-200" />
                                </Link>
                            );
                        })}
                    </div>

                    {/* User Actions */}
                    <div className="hidden md:flex items-center gap-4">
                        {user ? (
                            <div className="flex items-center gap-4">
                                <Link to={user.role === 'admin' ? '/admin' : user.role === 'vendor' ? '/vendor' : '/profile'}>
                                    <motion.div
                                        whileHover={{ scale: 1.05 }}
                                        className="flex items-center gap-2 px-3 py-1.5 rounded-full border border-gray-200/50 bg-white/10 backdrop-blur-sm cursor-pointer hover:bg-white/20 transition-all"
                                    >
                                        <div className="w-8 h-8 rounded-full bg-gradient-to-r from-primary to-secondary p-[2px]">
                                            <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                                                {user.avatar ? (
                                                    <img src={user.avatar} alt={user.name} className="w-full h-full object-cover" />
                                                ) : (
                                                    <FaUserCircle className="text-gray-400 text-xl" />
                                                )}
                                            </div>
                                        </div>
                                        <span className={`text-sm font-medium pr-2 max-w-[100px] truncate ${textColor}`}>
                                            {user.name.split(' ')[0]}
                                        </span>
                                    </motion.div>
                                </Link>
                                <button
                                    onClick={logout}
                                    className={`text-sm font-medium transition-colors ${textColor} hover:text-red-500`}
                                >
                                    Logout
                                </button>
                            </div>
                        ) : (
                            <div className="flex items-center gap-3">
                                <Link
                                    to="/login"
                                    className={`text-sm font-semibold transition-colors ${textColor} hover:text-primary`}
                                >
                                    Login
                                </Link>
                                <Link
                                    to="/signup"
                                    className="px-5 py-2.5 rounded-full bg-gray-900 text-white text-sm font-bold shadow-lg shadow-gray-900/20 hover:shadow-xl hover:-translate-y-0.5 transition-all duration-300 bg-gradient-to-r from-primary to-secondary"
                                >
                                    Get Started
                                </Link>
                            </div>
                        )}
                    </div>

                    {/* Mobile Menu Button */}
                    <motion.button
                        whileTap={{ scale: 0.9 }}
                        onClick={() => setIsOpen(!isOpen)}
                        className={`md:hidden p-2 rounded-lg ${textColor}`}
                    >
                        {isOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
                    </motion.button>
                </div>
            </div>

            {/* Mobile Navigation Overlay */}
            <AnimatePresence>
                {isOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: '100vh' }}
                        exit={{ opacity: 0, height: 0 }}
                        transition={{ duration: 0.3 }}
                        className={`md:hidden fixed inset-0 top-20 ${mobileMenuBg} z-40 overflow-y-auto`}
                    >
                        <div className="flex flex-col p-6 space-y-6">
                            <div className="flex flex-col space-y-2">
                                {navLinks.map((link, idx) => (
                                    <motion.div
                                        key={link.path}
                                        initial={{ opacity: 0, x: -20 }}
                                        animate={{ opacity: 1, x: 0 }}
                                        transition={{ delay: idx * 0.1 }}
                                    >
                                        <Link
                                            to={link.path}
                                            onClick={() => setIsOpen(false)}
                                            className={`flex items-center justify-between p-4 rounded-xl text-lg font-medium transition-all ${location.pathname === link.path
                                                    ? 'bg-primary/10 text-primary'
                                                    : 'text-gray-600 hover:bg-gray-50'
                                                }`}
                                        >
                                            {link.label}
                                            {location.pathname === link.path && (
                                                <div className="w-2 h-2 rounded-full bg-primary" />
                                            )}
                                        </Link>
                                    </motion.div>
                                ))}
                            </div>

                            <div className="border-t border-gray-100 pt-6">
                                {user ? (
                                    <div className="space-y-4">
                                        <div className="flex items-center gap-3 p-4 rounded-xl bg-gray-50">
                                            <div className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-secondary p-[2px]">
                                                <div className="w-full h-full rounded-full bg-white flex items-center justify-center overflow-hidden">
                                                    <FaUserCircle className="text-gray-400 text-2xl" />
                                                </div>
                                            </div>
                                            <div>
                                                <p className="font-bold text-gray-900">{user.name}</p>
                                                <p className="text-sm text-gray-500 capitalize">{user.role}</p>
                                            </div>
                                        </div>

                                        <div className="grid grid-cols-2 gap-3">
                                            <Link
                                                to={user.role === 'admin' ? '/admin' : user.role === 'vendor' ? '/vendor' : '/profile'}
                                                onClick={() => setIsOpen(false)}
                                                className="p-3 rounded-xl bg-primary/10 text-primary text-center font-semibold"
                                            >
                                                Dashboard
                                            </Link>
                                            <button
                                                onClick={() => { logout(); setIsOpen(false); }}
                                                className="p-3 rounded-xl bg-red-50 text-red-600 font-semibold"
                                            >
                                                Logout
                                            </button>
                                        </div>
                                    </div>
                                ) : (
                                    <div className="flex flex-col gap-3">
                                        <Link
                                            to="/login"
                                            onClick={() => setIsOpen(false)}
                                            className="w-full p-4 rounded-xl text-center font-semibold text-gray-700 bg-gray-50 hover:bg-gray-100 transition-colors"
                                        >
                                            Login
                                        </Link>
                                        <Link
                                            to="/signup"
                                            onClick={() => setIsOpen(false)}
                                            className="w-full p-4 rounded-xl text-center font-bold text-white bg-gradient-to-r from-primary to-secondary shadow-lg shadow-primary/20"
                                        >
                                            Get Started
                                        </Link>
                                    </div>
                                )}
                            </div>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>
        </nav>
    );
};

export default Navbar;
