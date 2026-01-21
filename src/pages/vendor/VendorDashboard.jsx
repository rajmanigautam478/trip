import React from 'react';
import { useData } from '../../context/DataContext';
import { FiDollarSign, FiShoppingBag, FiMap } from 'react-icons/fi';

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

const VendorDashboard = () => {
    const { tours, bookings } = useData();

    // Stats Logic
    const myTours = tours; // Ideally we verify ownership, but for mock, let's say all matching ID > 4 are vendor created maybe? 
    // Or simpler: Mock scenario where vendor sees everything for now, or we simulated filtering.
    // Let's assume vendor sees all bookings for simulation, or we can filter if we added 'vendorId' to tours.

    // For now, let's display global stats but titled "My Stats" for the mock
    const totalRevenue = bookings
        .filter(b => b.status === 'confirmed')
        .reduce((acc, curr) => {
            const tour = tours.find(t => t.id === curr.tourId);
            return acc + (tour ? parseInt(tour.price.replace(/[$,]/g, '')) : 0);
        }, 0);

    return (
        <div className="p-8">
            <h1 className="text-3xl font-bold text-gray-900 mb-8">Vendor Dashboard</h1>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
                <StatCard
                    icon={<FiDollarSign className="text-green-600" size={24} />}
                    title="My Revenue"
                    value={`$${totalRevenue.toLocaleString()}`}
                    color="bg-green-100"
                />
                <StatCard
                    icon={<FiShoppingBag className="text-blue-600" size={24} />}
                    title="My Bookings"
                    value={bookings.length}
                    color="bg-blue-100"
                />
                <StatCard
                    icon={<FiMap className="text-indigo-600" size={24} />}
                    title="My Tours"
                    value={tours.length}
                    color="bg-indigo-100"
                />
            </div>

            <div className="bg-white p-6 rounded-xl border border-gray-100 text-center text-gray-500">
                <p>Welcome to your vendor portal. Here you can manage your tours and view bookings.</p>
            </div>
        </div>
    );
};

export default VendorDashboard;
