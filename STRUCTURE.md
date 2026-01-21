# Frontend Directory Structure

```
frontend/
├── public/                 # Static assets
├── src/
│   ├── components/         # Reusable React components
│   │   ├── Navbar.jsx
│   │   ├── Footer.jsx
│   │   ├── Destinations.jsx
│   │   ├── Features.jsx
│   │   ├── Hero.jsx
│   │   ├── Testimonials.jsx
│   │   └── WhyChooseUs.jsx
│   │
│   ├── pages/              # Page components (routes)
│   │   ├── Home.jsx
│   │   ├── Tours.jsx
│   │   ├── Destinations.jsx
│   │   ├── About.jsx
│   │   ├── Contact.jsx
│   │   ├── FAQ.jsx
│   │   ├── Login.jsx
│   │   ├── Signup.jsx
│   │   ├── Checkout.jsx
│   │   ├── BookingSuccess.jsx
│   │   ├── admin/
│   │   │   ├── AdminLayout.jsx
│   │   │   ├── Dashboard.jsx
│   │   │   ├── AdminTours.jsx
│   │   │   ├── AdminBookings.jsx
│   │   │   └── AdminUsers.jsx
│   │   └── vendor/
│   │       ├── VendorLayout.jsx
│   │       ├── VendorDashboard.jsx
│   │       └── VendorTours.jsx
│   │
│   ├── context/            # React Context (State Management)
│   │   ├── AuthContext.jsx
│   │   └── DataContext.jsx
│   │
│   ├── services/           # API calls & external services
│   │   └── api.service.js
│   │
│   ├── hooks/              # Custom React hooks
│   │   └── index.js
│   │
│   ├── utils/              # Utility functions
│   │   └── helpers.js
│   │
│   ├── config/             # Configuration files
│   │   └── api.config.js
│   │
│   ├── constants/          # App constants
│   │   └── index.js
│   │
│   ├── styles/             # Global & component styles
│   │   ├── index.css
│   │   ├── App.css
│   │   └── README.md
│   │
│   ├── assets/             # Images, icons, etc.
│   │
│   ├── App.jsx             # Root component
│   └── main.jsx            # Entry point
│
├── index.html              # HTML template
├── package.json            # Dependencies
├── vite.config.js          # Vite config
├── eslint.config.js        # ESLint config
└── .gitignore
```

## Folder Purposes:
- **components/** - Reusable UI components
- **pages/** - Page-level components for routing
- **context/** - Global state management
- **services/** - API calls and service functions
- **hooks/** - Custom React hooks
- **utils/** - Helper functions
- **config/** - Configuration settings
- **constants/** - Application constants
- **styles/** - CSS files
- **assets/** - Static files (images, fonts, etc.)
