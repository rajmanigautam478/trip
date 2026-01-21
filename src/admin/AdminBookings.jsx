import React from 'react';
import { useData } from '../../context/DataContext';

const AdminBookings = () => {
    const { bookings, tours, users } = useData();

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">All Bookings</h1>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
                <table className="w-full text-left">
                    <thead>
                        <tr className="bg-gray-50 text-gray-500 text-sm border-b border-gray-200">
                            <th className="py-4 px-6">Booking ID</th>
                            <th className="py-4 px-6">Customer</th>
                            <th className="py-4 px-6">Tour</th>
                            <th className="py-4 px-6">Date</th>
                            <th className="py-4 px-6">Amount</th>
                            <th className="py-4 px-6">Status</th>
                        </tr>
                    </thead>
                    <tbody>
                        {bookings.map(booking => {
                            const user = users.find(u => u.id === booking.userId);
                            const tour = tours.find(t => t.id === booking.tourId);

                            return (
                                <tr key={booking.id} className="border-b last:border-0 border-gray-100 hover:bg-gray-50">
                                    <td className="py-4 px-6 font-medium">#{booking.id}</td>
                                    <td className="py-4 px-6">
                                        <div className="font-medium text-gray-900">{user?.name}</div>
                                        <div className="text-sm text-gray-500">{user?.email}</div>
                                    </td>
                                    <td className="py-4 px-6 font-medium text-primary">{tour?.title}</td>
                                    <td className="py-4 px-6 text-gray-600">{booking.date}</td>
                                    <td className="py-4 px-6 font-bold text-gray-900">{tour?.price}</td>
                                    <td className="py-4 px-6">
                                        <span className={`px-3 py-1 rounded-full text-xs font-bold uppercase ${booking.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
                                            }`}>
                                            {booking.status}
                                        </span>
                                    </td>
                                </tr>
                            );
                        })}
                    </tbody>
                </table>
            </div>
        </div>
    );
};

export default AdminBookings;
