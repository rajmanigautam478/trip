import React from 'react';
import { useData } from '../../context/DataContext';
import { FiDollarSign, FiShoppingBag, FiUsers, FiMap } from 'react-icons/fi';

const StatCard = ({ icon, title, value, color }) => (
    <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100 flex items-center gap-4">
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${color}`}>
            {icon}
        </div>
        <div>
            <h3 className="text-sm font-medium text-gray-500">{title}</h3>
            <p className="text-2xl font-bold text-gray-900">{value}</p>
        </div>
    </div>
);

const Dashboard = () => {
    const { tours, users, bookings } = useData();

    const totalRevenue = bookings
        .filter(b => b.status === 'confirmed')
        .reduce((acc, curr) => {
            const tour = tours.find(t => t.id === curr.tourId);
            return acc + (tour ? parseInt(tour.price.replace(/[$,]/g, '')) : 0);
        }, 0);

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Dashboard Overview</h1>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
                <StatCard
                    icon={<FiDollarSign className="text-green-600" size={24} />}
                    title="Total Revenue"
                    value={`$${totalRevenue.toLocaleString()}`}
                    color="bg-green-100"
                />
                <StatCard
                    icon={<FiShoppingBag className="text-blue-600" size={24} />}
                    title="Total Bookings"
                    value={bookings.length}
                    color="bg-blue-100"
                />
                <StatCard
                    icon={<FiUsers className="text-purple-600" size={24} />}
                    title="Total Users"
                    value={users.length}
                    color="bg-purple-100"
                />
                <StatCard
                    icon={<FiMap className="text-orange-600" size={24} />}
                    title="Active Tours"
                    value={tours.length}
                    color="bg-orange-100"
                />
            </div>

            <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-6">
                <h2 className="text-xl font-bold text-gray-900 mb-6">Recent Bookings</h2>
                <div className="overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-gray-200 text-gray-500 text-sm">
                                <th className="pb-3 px-4">Booking ID</th>
                                <th className="pb-3 px-4">User</th>
                                <th className="pb-3 px-4">Tour</th>
                                <th className="pb-3 px-4">Date</th>
                                <th className="pb-3 px-4">Status</th>
                            </tr>
                        </thead>
                        <tbody>
                            {bookings.map(booking => {
                                const user = users.find(u => u.id === booking.userId);
                                const tour = tours.find(t => t.id === booking.tourId);
                                return (
                                    <tr key={booking.id} className="border-b last:border-0 border-gray-100 hover:bg-gray-50 text-sm">
                                        <td className="py-3 px-4 font-medium">#{booking.id}</td>
                                        <td className="py-3 px-4">{user?.name}</td>
                                        <td className="py-3 px-4">{tour?.title}</td>
                                        <td className="py-3 px-4">{booking.date}</td>
                                        <td className="py-3 px-4">
                                            <span className={`px-2 py-1 rounded-full text-xs font-medium ${booking.status === 'confirmed' ? 'bg-green-100 text-green-700' : 'bg-yellow-100 text-yellow-700'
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
        </div>
    );
};

export default Dashboard;
