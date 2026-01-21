import React, { useState } from 'react';
import { FiPlus, FiMinus, FiHelpCircle } from 'react-icons/fi';
import { motion, AnimatePresence } from 'framer-motion';

const faqs = [
    {
        question: 'How do I book a tour?',
        answer: 'You can book a tour by browsing our "Tours" page, selecting your desired package, and clicking the "Book Now" button. Follow the instructions to complete your payment and reservation.',
        icon: '📅'
    },
    {
        question: 'What payment methods do you accept?',
        answer: 'We accept major credit cards (Visa, MasterCard, American Express), PayPal, and bank transfers. All payments are processed securely.',
        icon: '💳'
    },
    {
        question: 'Can I cancel my booking?',
        answer: 'Yes, cancellations are possible. Depending on the tour and how far in advance you cancel, you may be eligible for a full or partial refund. Please refer to our Cancellation Policy for more details.',
        icon: '❌'
    },
    {
        question: 'Do you offer travel insurance?',
        answer: 'While we do not provide travel insurance directly, we highly recommend purchasing it through our trusted partners or your preferred provider to cover unexpected events.',
        icon: '🛡️'
    },
    {
        question: 'Are there group discounts?',
        answer: 'Yes! We offer special discounts for groups of 10 or more. Please contact our support team to discuss your group travel needs.',
        icon: '👥'
    }
];

const FAQ = () => {
    const [activeIndex, setActiveIndex] = useState(null);

    const toggleAccordion = (index) => {
        setActiveIndex(activeIndex === index ? null : index);
    };

    return (
        <div className="w-full pt-20 min-h-screen bg-white relative overflow-hidden">
            {/* Background Elements */}
            <div className="absolute top-0 right-0 w-96 h-96 bg-primary/5 rounded-full blur-3xl"></div>
            <div className="absolute bottom-0 left-0 w-96 h-96 bg-secondary/5 rounded-full blur-3xl"></div>

            {/* Hero Section */}
            <div className="w-full py-24 relative z-10">
                <div className="w-full px-4 sm:px-6 lg:px-8">
                    <motion.div
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="flex justify-center mb-8"
                    >
                        <div className="w-24 h-24 bg-gradient-to-br from-primary to-secondary text-white rounded-3xl flex items-center justify-center shadow-xl">
                            <FiHelpCircle size={48} />
                        </div>
                    </motion.div>

                    <motion.h1
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="text-6xl md:text-7xl font-black text-gray-900 mb-8 text-center"
                    >
                        Frequently Asked <span className="bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">Questions</span>
                    </motion.h1>
                    <motion.p
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: 0.1 }}
                        className="text-2xl text-gray-600 text-center max-w-3xl mx-auto"
                    >
                        Find answers to everything you need to know about our services and booking process.
                    </motion.p>
                </div>
            </div>

            {/* FAQ Accordion */}
            <div className="w-full px-4 sm:px-6 lg:px-8 py-24 relative z-10">
                <div className="max-w-3xl mx-auto space-y-4">
                    {faqs.map((faq, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 20 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.1 }}
                            className="bg-white border border-gray-200 rounded-2xl overflow-hidden shadow-lg hover:shadow-xl transition-shadow"
                        >
                            {/* Accordion Header */}
                            <motion.button
                                onClick={() => toggleAccordion(index)}
                                whileHover={{ backgroundColor: 'rgba(15, 23, 42, 0.02)' }}
                                className="w-full flex items-center justify-between p-8 text-left group"
                            >
                                {/* Icon and Question */}
                                <div className="flex items-center gap-6 flex-1">
                                    <span className="text-4xl flex-shrink-0">{faq.icon}</span>
                                    <span className="text-xl font-bold text-gray-900 group-hover:text-primary transition-colors">{faq.question}</span>
                                </div>

                                {/* Expand/Collapse Icon */}
                                <motion.div
                                    animate={{ rotate: activeIndex === index ? 180 : 0 }}
                                    transition={{ duration: 0.3 }}
                                    className="flex-shrink-0 ml-4"
                                >
                                    {activeIndex === index ? (
                                        <FiMinus className="text-primary" size={28} />
                                    ) : (
                                        <FiPlus className="text-gray-400 group-hover:text-primary transition-colors" size={28} />
                                    )}
                                </motion.div>
                            </motion.button>

                            {/* Accordion Content */}
                            <AnimatePresence>
                                {activeIndex === index && (
                                    <motion.div
                                        initial={{ opacity: 0, height: 0 }}
                                        animate={{ opacity: 1, height: 'auto' }}
                                        exit={{ opacity: 0, height: 0 }}
                                        transition={{ duration: 0.3 }}
                                        className="overflow-hidden"
                                    >
                                        <div className="px-8 pb-8 border-t border-gray-200 text-gray-700 text-lg leading-relaxed">
                                            {faq.answer}
                                        </div>
                                    </motion.div>
                                )}
                            </AnimatePresence>
                        </motion.div>
                    ))}
                </div>

                {/* CTA Section */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="max-w-3xl mx-auto mt-20 bg-gradient-to-r from-primary to-secondary rounded-3xl p-12 text-center text-white"
                >
                    <h3 className="text-3xl font-bold mb-4">Didn't find the answer?</h3>
                    <p className="text-lg opacity-90 mb-8">Our support team is here to help you 24/7</p>
                    <motion.button
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                        className="bg-white text-primary px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all"
                    >
                        Contact Support 💬
                    </motion.button>
                </motion.div>
            </div>
        </div>
    );
};

export default FAQ;
