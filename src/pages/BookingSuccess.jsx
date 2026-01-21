import React from 'react';
import { Link } from 'react-router-dom';
import { FiCheckCircle, FiHome, FiMap } from 'react-icons/fi';

const BookingSuccess = () => {
    return (
        <div className="min-h-screen pt-20 flex items-center justify-center bg-gray-50 px-4">
            <div className="max-w-md w-full bg-white rounded-2xl shadow-lg p-8 text-center">
                <div className="w-20 h-20 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-6">
                    <FiCheckCircle className="text-green-500" size={40} />
                </div>

                <h1 className="text-3xl font-bold text-gray-900 mb-2">Booking Confirmed!</h1>
                <p className="text-gray-600 mb-8">
                    Your payment was successful and your trip has been booked. We've sent a confirmation email with all the details.
                </p>

                <div className="space-y-3">
                    <Link
                        to="/tours"
                        className="block w-full py-3 px-4 bg-primary text-white rounded-xl font-bold hover:bg-primary-hover transition-colors flex items-center justify-center gap-2"
                    >
                        <FiMap /> Browse More Tours
                    </Link>
                    <Link
                        to="/"
                        className="block w-full py-3 px-4 bg-gray-100 text-gray-700 rounded-xl font-bold hover:bg-gray-200 transition-colors flex items-center justify-center gap-2"
                    >
                        <FiHome /> Back to Home
                    </Link>
                </div>
            </div>
        </div>
    );
};

export default BookingSuccess;
