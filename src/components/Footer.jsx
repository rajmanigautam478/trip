import React, { useState } from 'react';
import { FaFacebook, FaInstagram, FaTwitter, FaYoutube, FaPhone, FaEnvelope, FaMapMarkerAlt } from 'react-icons/fa';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

const Footer = () => {
    const [email, setEmail] = useState('');

    const footerLinks = [
        {
            title: 'Quick Links',
            links: [
                { label: 'Home', path: '/' },
                { label: 'Destinations', path: '/destinations' },
                { label: 'Tours', path: '/tours' },
                { label: 'About Us', path: '/about' }
            ]
        },
        {
            title: 'Support',
            links: [
                { label: 'Contact Us', path: '/contact' },
                { label: 'FAQ', path: '/faq' },
                { label: 'Privacy Policy', path: '#' },
                { label: 'Terms of Service', path: '#' }
            ]
        }
    ];

    const socialLinks = [
        { icon: FaFacebook, label: 'Facebook' },
        { icon: FaInstagram, label: 'Instagram' },
        { icon: FaTwitter, label: 'Twitter' },
        { icon: FaYoutube, label: 'Youtube' }
    ];

    return (
        <footer className="w-full bg-gradient-to-b from-gray-900 via-gray-900 to-black text-white pt-16 pb-8 border-t border-primary/20">
            <div className="w-full px-0">
                {/* Main Footer Content */}
                <div className="px-6 sm:px-8 lg:px-12 mb-12">
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-5 gap-8">
                        {/* Brand Section */}
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} className="col-span-1 md:col-span-2 lg:col-span-1">
                            <Link to="/">
                                <h2 className="text-3xl font-bold bg-gradient-to-r from-white to-primary bg-clip-text text-transparent mb-3">
                                    Trawwel
                                </h2>
                            </Link>
                            <p className="text-gray-400 text-sm leading-6 mb-6">
                                Discover breathtaking destinations and create unforgettable memories with our premium travel experiences.
                            </p>
                            
                            {/* Contact Info */}
                            <div className="space-y-3">
                                <div className="flex items-center gap-3 text-gray-300 hover:text-primary transition-colors">
                                    <FaMapMarkerAlt size={16} className="flex-shrink-0" />
                                    <span className="text-sm">123 Travel Street, World</span>
                                </div>
                                <div className="flex items-center gap-3 text-gray-300 hover:text-primary transition-colors">
                                    <FaPhone size={16} className="flex-shrink-0" />
                                    <span className="text-sm">+1 (555) 123-4567</span>
                                </div>
                                <div className="flex items-center gap-3 text-gray-300 hover:text-primary transition-colors">
                                    <FaEnvelope size={16} className="flex-shrink-0" />
                                    <span className="text-sm">hello@trawwel.com</span>
                                </div>
                            </div>
                        </motion.div>

                        {/* Quick Links */}
                        {footerLinks.map((section, idx) => (
                            <motion.div
                                key={idx}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                transition={{ delay: idx * 0.1 }}
                            >
                                <h3 className="text-lg font-semibold mb-6 text-white">{section.title}</h3>
                                <ul className="space-y-3">
                                    {section.links.map((link, i) => (
                                        <li key={i}>
                                            <Link
                                                to={link.path}
                                                className="text-gray-400 hover:text-primary text-sm transition-colors duration-300 flex items-center gap-2 group"
                                            >
                                                <span className="w-1 h-1 bg-primary rounded-full opacity-0 group-hover:opacity-100 transition-all"></span>
                                                {link.label}
                                            </Link>
                                        </li>
                                    ))}
                                </ul>
                            </motion.div>
                        ))}

                        {/* Social & Newsletter */}
                        <motion.div initial={{ opacity: 0, y: 20 }} whileInView={{ opacity: 1, y: 0 }} transition={{ delay: 0.3 }}>
                            <h3 className="text-lg font-semibold mb-6 text-white">Follow Us</h3>
                            <div className="flex gap-4 mb-8">
                                {socialLinks.map((social, idx) => {
                                    const Icon = social.icon;
                                    return (
                                        <a
                                            key={idx}
                                            href="#"
                                            className="w-10 h-10 rounded-full bg-gradient-to-r from-primary to-secondary flex items-center justify-center text-white hover:shadow-lg transition-all hover:scale-110 transform"
                                            title={social.label}
                                        >
                                            <Icon size={18} />
                                        </a>
                                    );
                                })}
                            </div>

                            <div>
                                <h4 className="text-sm font-semibold mb-3 text-white">Newsletter</h4>
                                <div className="flex gap-2">
                                    <input
                                        type="email"
                                        value={email}
                                        onChange={(e) => setEmail(e.target.value)}
                                        placeholder="Your email"
                                        className="flex-1 bg-gray-800 text-white px-4 py-2 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary text-sm transition-all"
                                    />
                                    <button className="bg-gradient-to-r from-primary to-secondary text-white px-4 py-2 rounded-lg hover:shadow-lg transition-all hover:scale-105 font-medium text-sm">
                                        Join
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    </div>
                </div>

                {/* Divider */}
                <div className="border-t border-gray-800 my-8"></div>

                {/* Bottom Section */}
                <div className="px-6 sm:px-8 lg:px-12">
                    <div className="flex flex-col md:flex-row items-center justify-between gap-4">
                        <p className="text-gray-500 text-sm text-center md:text-left">
                            &copy; {new Date().getFullYear()} Trawwel. All rights reserved.
                        </p>
                        <div className="flex items-center gap-6">
                            <a href="#" className="text-gray-500 hover:text-primary text-sm transition-colors">
                                Privacy
                            </a>
                            <a href="#" className="text-gray-500 hover:text-primary text-sm transition-colors">
                                Terms
                            </a>
                            <a href="#" className="text-gray-500 hover:text-primary text-sm transition-colors">
                                Cookies
                            </a>
                        </div>
                    </div>
                </div>

                {/* Scroll to Top */}
                <motion.button
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
                    className="fixed bottom-8 right-8 w-12 h-12 rounded-full bg-gradient-to-r from-primary to-secondary text-white flex items-center justify-center hover:shadow-lg transition-all hover:scale-110 transform hidden md:flex z-40"
                >
                    ↑
                </motion.button>
            </div>
        </footer>
    );
};

export default Footer;
