import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useData } from '../context/DataContext';
import { useAuth } from '../context/AuthContext';
import { FiCreditCard, FiCalendar, FiUser, FiMail, FiLock, FiCheck, FiArrowLeft } from 'react-icons/fi';
import { motion } from 'framer-motion';

const Checkout = () => {
    const { id } = useParams();
    const navigate = useNavigate();
    const { tours, addBooking } = useData();
    const { user } = useAuth();

    const tour = tours.find(t => t.id === parseInt(id));

    const [formData, setFormData] = useState({
        name: user?.name || '',
        email: user?.email || '',
        cardNumber: '',
        expiry: '',
        cvv: ''
    });
    const [processing, setProcessing] = useState(false);

    if (!tour) return <div className="pt-24 text-center text-2xl font-bold text-gray-900">Tour not found</div>;

    const handleSubmit = (e) => {
        e.preventDefault();
        setProcessing(true);

        // Simulate payment processing
        setTimeout(() => {
            addBooking({
                tourId: tour.id,
                userId: user?.id || 999, // Fallback for guest
                guestDetails: { name: formData.name, email: formData.email },
                date: new Date().toISOString().split('T')[0],
                status: 'confirmed'
            });
            setProcessing(false);
            navigate('/booking-success');
        }, 2000);
    };

    return (
        <div className="w-full pt-24 min-h-screen bg-gradient-to-b from-gray-50 to-white pb-12 relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>

            <div className="max-w-6xl mx-auto px-4 relative z-10">
                {/* Header */}
                <motion.button
                    whileHover={{ x: -5 }}
                    onClick={() => navigate(-1)}
                    className="flex items-center gap-2 text-primary font-bold text-lg mb-12 hover:gap-3 transition-all"
                >
                    <FiArrowLeft size={24} />
                    Back
                </motion.button>

                <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-5xl md:text-6xl font-black text-gray-900 mb-4"
                >
                    Complete Your <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Booking</span>
                </motion.h1>
                <motion.p
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1 }}
                    className="text-xl text-gray-600 mb-16"
                >
                    Secure payment processing with 100% encryption
                </motion.p>

                <div className="grid md:grid-cols-3 gap-8">
                    {/* Order Summary */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="md:col-span-1 order-2 md:order-1"
                    >
                        <div className="bg-white border border-gray-200 rounded-3xl shadow-xl p-8 sticky top-24">
                            <h2 className="text-2xl font-bold mb-6 flex items-center gap-2">
                                <FiCheck className="text-primary" size={28} />
                                Order Summary
                            </h2>

                            {/* Tour Image */}
                            <motion.img
                                whileHover={{ scale: 1.05 }}
                                src={tour.image}
                                alt={tour.title}
                                className="w-full h-48 object-cover rounded-2xl mb-6 shadow-lg"
                            />

                            {/* Tour Details */}
                            <div className="space-y-4">
                                <div>
                                    <h3 className="font-bold text-lg text-gray-900">{tour.title}</h3>
                                    <p className="text-gray-600 text-sm">{tour.duration}</p>
                                </div>

                                {/* Divider */}
                                <div className="h-px bg-gray-200"></div>

                                {/* Price Breakdown */}
                                <div className="space-y-3">
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Tour Price:</span>
                                        <span className="font-semibold text-gray-900">{tour.price}</span>
                                    </div>
                                    <div className="flex justify-between">
                                        <span className="text-gray-600">Tax (18%):</span>
                                        <span className="font-semibold text-gray-900">₹{Math.round(parseInt(tour.price.replace('₹', '')) * 0.18)}</span>
                                    </div>
                                </div>

                                {/* Divider */}
                                <div className="h-px bg-gray-200"></div>

                                {/* Total */}
                                <div className="bg-gradient-to-r from-primary to-secondary rounded-2xl p-6 text-white">
                                    <p className="text-sm opacity-90">Total Amount</p>
                                    <p className="text-3xl font-black">{tour.price}</p>
                                </div>

                                {/* Security Badge */}
                                <div className="flex items-center justify-center gap-2 text-sm text-gray-600 pt-4 border-t border-gray-200">
                                    <FiLock size={16} className="text-primary" />
                                    Secure Payment
                                </div>
                            </div>
                        </div>
                    </motion.div>

                    {/* Payment Form */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.2 }}
                        className="md:col-span-2 order-1 md:order-2"
                    >
                        <form onSubmit={handleSubmit} className="bg-white border border-gray-200 rounded-3xl shadow-xl p-8 md:p-12 space-y-8">

                            {/* Personal Details */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.3 }}
                            >
                                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                    <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center">1</div>
                                    Personal Details
                                </h3>
                                <div className="grid md:grid-cols-2 gap-6">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-900 mb-3">Full Name</label>
                                        <input
                                            type="text"
                                            required
                                            className="w-full border-2 border-gray-200 rounded-xl px-6 py-4 focus:border-primary focus:outline-none transition-colors text-gray-900 font-medium"
                                            placeholder="John Doe"
                                            value={formData.name}
                                            onChange={e => setFormData({ ...formData, name: e.target.value })}
                                        />
                                    </div>
                                    <div>
                                        <label className="block text-sm font-bold text-gray-900 mb-3">Email Address</label>
                                        <input
                                            type="email"
                                            required
                                            className="w-full border-2 border-gray-200 rounded-xl px-6 py-4 focus:border-primary focus:outline-none transition-colors text-gray-900 font-medium"
                                            placeholder="you@example.com"
                                            value={formData.email}
                                            onChange={e => setFormData({ ...formData, email: e.target.value })}
                                        />
                                    </div>
                                </div>
                            </motion.div>

                            {/* Payment Details */}
                            <motion.div
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.4 }}
                            >
                                <h3 className="text-2xl font-bold mb-6 flex items-center gap-3">
                                    <div className="w-10 h-10 bg-primary text-white rounded-full flex items-center justify-center">2</div>
                                    Payment Details
                                </h3>
                                <div className="space-y-6">
                                    <div>
                                        <label className="block text-sm font-bold text-gray-900 mb-3">Card Number</label>
                                        <div className="relative">
                                            <input
                                                type="text"
                                                required
                                                placeholder="0000 0000 0000 0000"
                                                className="w-full border-2 border-gray-200 rounded-xl pl-12 pr-6 py-4 focus:border-primary focus:outline-none transition-colors text-gray-900 font-medium"
                                                value={formData.cardNumber}
                                                onChange={e => setFormData({ ...formData, cardNumber: e.target.value })}
                                            />
                                            <FiCreditCard className="absolute left-4 top-4 text-gray-400 pointer-events-none" size={20} />
                                        </div>
                                    </div>
                                    <div className="grid grid-cols-2 gap-6">
                                        <div>
                                            <label className="block text-sm font-bold text-gray-900 mb-3">Expiry Date</label>
                                            <div className="relative">
                                                <input
                                                    type="text"
                                                    required
                                                    placeholder="MM/YY"
                                                    className="w-full border-2 border-gray-200 rounded-xl pl-12 pr-6 py-4 focus:border-primary focus:outline-none transition-colors text-gray-900 font-medium"
                                                    value={formData.expiry}
                                                    onChange={e => setFormData({ ...formData, expiry: e.target.value })}
                                                />
                                                <FiCalendar className="absolute left-4 top-4 text-gray-400 pointer-events-none" size={20} />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-bold text-gray-900 mb-3">CVV</label>
                                            <div className="relative">
                                                <input
                                                    type="text"
                                                    required
                                                    placeholder="123"
                                                    className="w-full border-2 border-gray-200 rounded-xl pl-12 pr-6 py-4 focus:border-primary focus:outline-none transition-colors text-gray-900 font-medium"
                                                    value={formData.cvv}
                                                    onChange={e => setFormData({ ...formData, cvv: e.target.value })}
                                                />
                                                <FiLock className="absolute left-4 top-4 text-gray-400 pointer-events-none" size={20} />
                                            </div>
                                        </div>
                                    </div>
                                </div>
                            </motion.div>

                            {/* Submit Button */}
                            <motion.button
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: 0.5 }}
                                type="submit"
                                disabled={processing}
                                whileHover={{ scale: 1.02 }}
                                whileTap={{ scale: 0.98 }}
                                className={`w-full py-4 rounded-2xl font-bold text-lg transition-all flex items-center justify-center gap-2 ${
                                    processing
                                        ? 'bg-gray-400 text-white cursor-not-allowed'
                                        : 'bg-gradient-to-r from-primary to-secondary text-white hover:shadow-xl hover:shadow-primary/30'
                                }`}
                            >
                                {processing ? (
                                    <>
                                        <div className="w-5 h-5 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                                        Processing...
                                    </>
                                ) : (
                                    <>
                                        <FiLock size={20} />
                                        Complete Booking
                                    </>
                                )}
                            </motion.button>

                            {/* Security Info */}
                            <div className="bg-gradient-to-r from-green-50 to-emerald-50 border border-green-200 rounded-2xl p-6 flex items-center gap-4">
                                <div className="w-12 h-12 bg-green-500 text-white rounded-full flex items-center justify-center flex-shrink-0">
                                    <FiLock size={24} />
                                </div>
                                <div>
                                    <p className="font-bold text-green-900">Secure Payment Guaranteed</p>
                                    <p className="text-sm text-green-700">Your payment is encrypted with 256-bit SSL security</p>
                                </div>
                            </div>
                        </form>
                    </motion.div>
                </div>
            </div>
        </div>
    );
};

export default Checkout;
