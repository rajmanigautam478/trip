import React, { createContext, useState, useContext, useEffect } from 'react';

const DataContext = createContext();

export const useData = () => useContext(DataContext);

export const DataProvider = ({ children }) => {
    // Initial Mock Data
    const initialTours = [
        {
            id: 1,
            title: 'European Grand Tour',
            duration: '14 Days',
            price: '$2,499',
            rating: 4.8,
            location: 'Europe',
            image: 'https://images.unsplash.com/photo-1471306224500-6d0d218be372?auto=format&fit=crop&q=80'
        },
        {
            id: 2,
            title: 'Asian Adventure',
            duration: '10 Days',
            price: '$1,899',
            rating: 4.7,
            location: 'Asia',
            image: 'https://images.unsplash.com/photo-1540959733332-eab4deabeeaf?auto=format&fit=crop&q=80'
        },
        {
            id: 3,
            title: 'Island Hopping',
            duration: '7 Days',
            price: '$1,299',
            rating: 4.9,
            location: 'Caribbean',
            image: 'https://images.unsplash.com/photo-1590523277543-a94d2e4eb00b?auto=format&fit=crop&q=80'
        },
        {
            id: 4,
            title: 'Safari Expedition',
            duration: '9 Days',
            price: '$3,199',
            rating: 4.6,
            location: 'Africa',
            image: 'https://images.unsplash.com/photo-1516426122078-c23e76319801?auto=format&fit=crop&q=80'
        },
        {
            id: 5,
            title: 'Inca Trail Trek',
            duration: '6 Days',
            price: '$1,599',
            rating: 4.9,
            location: 'Peru',
            image: 'https://images.unsplash.com/photo-1587595431973-160d0d94add1?auto=format&fit=crop&q=80'
        },
        {
            id: 6,
            title: 'Great Barrier Reef',
            duration: '5 Days',
            price: '$1,399',
            rating: 4.8,
            location: 'Australia',
            image: 'https://images.unsplash.com/photo-1582967788606-a171f1080ca8?auto=format&fit=crop&q=80'
        },
        {
            id: 7,
            title: 'Santorini Escape',
            duration: '8 Days',
            price: '$2,199',
            rating: 4.7,
            location: 'Greece',
            image: 'https://images.unsplash.com/photo-1570077188670-e3a8d69ac5ff?auto=format&fit=crop&q=80'
        },
        {
            id: 8,
            title: 'Kyoto Cultural Tour',
            duration: '11 Days',
            price: '$2,699',
            rating: 4.9,
            location: 'Japan',
            image: 'https://images.unsplash.com/photo-1493976040374-85c8e12f0c0e?auto=format&fit=crop&q=80'
        }
    ];

    const initialUsers = [
        { id: 1, name: 'John Doe', email: 'john@example.com', role: 'user' },
        { id: 2, name: 'Admin User', email: 'admin@trawwel.com', role: 'admin' },
        { id: 3, name: 'Jane Smith', email: 'jane@example.com', role: 'user' }
    ];

    const initialBookings = [
        { id: 1, tourId: 1, userId: 1, date: '2024-05-15', status: 'confirmed' },
        { id: 2, tourId: 3, userId: 3, date: '2024-06-20', status: 'pending' }
    ];

    const [tours, setTours] = useState(initialTours);
    const [users, setUsers] = useState(initialUsers);
    const [bookings, setBookings] = useState(initialBookings);

    const addTour = (newTour) => {
        setTours([...tours, { ...newTour, id: tours.length + 1 }]);
    };

    const deleteTour = (id) => {
        setTours(tours.filter(tour => tour.id !== id));
    };

    const deleteUser = (id) => {
        setUsers(users.filter(user => user.id !== id));
    };


    const addBooking = (booking) => {
        setBookings([{ ...booking, id: bookings.length + 1 }, ...bookings]);
    };

    return (
        <DataContext.Provider value={{
            tours,
            users,
            bookings,
            addTour,
            deleteTour,
            deleteUser,
            setBookings,
            addBooking
        }}>
            {children}
        </DataContext.Provider>
    );
};
