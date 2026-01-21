import API_BASE_URL from '../config/api.config';

// Auth Service
export const authService = {
    register: async (data) => {
        const response = await fetch(`${API_BASE_URL}/auth/register`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return response.json();
    },

    login: async (data) => {
        const response = await fetch(`${API_BASE_URL}/auth/login`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(data)
        });
        return response.json();
    },

    getMe: async (token) => {
        const response = await fetch(`${API_BASE_URL}/auth/me`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        return response.json();
    }
};

// Tours Service
export const tourService = {
    getAllTours: async () => {
        const response = await fetch(`${API_BASE_URL}/tours`);
        return response.json();
    },

    getTourById: async (id) => {
        const response = await fetch(`${API_BASE_URL}/tours/${id}`);
        return response.json();
    },

    createTour: async (data, token) => {
        const response = await fetch(`${API_BASE_URL}/tours`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        return response.json();
    }
};

// Bookings Service
export const bookingService = {
    createBooking: async (data, token) => {
        const response = await fetch(`${API_BASE_URL}/bookings`, {
            method: 'POST',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            },
            body: JSON.stringify(data)
        });
        return response.json();
    },

    getUserBookings: async (token) => {
        const response = await fetch(`${API_BASE_URL}/bookings`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        return response.json();
    },

    getBookingById: async (id, token) => {
        const response = await fetch(`${API_BASE_URL}/bookings/${id}`, {
            method: 'GET',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        return response.json();
    },

    cancelBooking: async (id, token) => {
        const response = await fetch(`${API_BASE_URL}/bookings/${id}/cancel`, {
            method: 'PUT',
            headers: {
                'Authorization': `Bearer ${token}`,
                'Content-Type': 'application/json'
            }
        });
        return response.json();
    }
};
