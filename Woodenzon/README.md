# Woodly App - Digital Carpentry Service Platform

A modern, full-stack web application that connects customers with skilled carpenters for various carpentry services.

## Features

### For Customers
- Post service requests
- Browse pre-designed furniture catalogs
- Book carpenters
- Track orders in real-time
- Make secure online payments
- Leave ratings and reviews

### For Carpenters
- Create professional profiles
- Showcase portfolios with images
- Manage bookings
- Update availability status
- Track earnings
- Receive customer feedback

### For Admins
- Manage users, services, payments
- Handle subscriptions
- Manage advertisements and featured listings

## Tech Stack

### Backend
- Django 4.2+
- Django REST Framework
- JWT Authentication
- PostgreSQL
- Cloudinary (image storage)
- Razorpay (payment integration)

### Frontend
- React 18+
- Vite
- React Router
- Axios
- CSS3

## Project Structure

```
Woodly/
├── backend/                 # Django Backend
│   ├── woodly/             # Main Django project
│   ├── users/              # User management app
│   ├── services/          # Services & catalog app
│   ├── bookings/           # Bookings app
│   ├── payments/           # Payments app
│   ├── manage.py
│   └── requirements.txt
│
├── Frontend/                # React Frontend
│   ├── src/
│   │   ├── components/    # Reusable components
│   │   ├── pages/          # Page components
│   │   ├── services/      # API services
│   │   ├── App.jsx
│   │   └── index.css
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

## Setup Instructions

### Prerequisites
- Python 3.10+
- Node.js 18+
- PostgreSQL 14+
- Git

### Backend Setup

1. Navigate to the backend directory:
```bash
cd backend
```

2. Create a virtual environment:
```bash
python -m venv venv
```

3. Activate the virtual environment:
- Windows: `venv\Scripts\activate`
- Mac/Linux: `source venv/bin/activate`

4. Install dependencies:
```bash
pip install -r requirements.txt
```

5. Configure environment variables in `woodly/settings.py`:
   - Update database credentials
   - Add Cloudinary API keys
   - Add Razorpay keys
   - Set email configuration

6. Run migrations:
```bash
python manage.py makemigrations
python manage.py migrate
```

7. Create superuser (admin):
```bash
python manage.py createsuperuser
```

8. Run the development server:
```bash
python manage.py runserver
```

The backend will be available at `http://localhost:8000`

### Frontend Setup

1. Navigate to the frontend directory:
```bash
cd Frontend
```

2. Install dependencies:
```bash
npm install
```

3. Start the development server:
```bash
npm run dev
```

The frontend will be available at `http://localhost:5173`

## API Endpoints

### Authentication
- `POST /api/users/register/` - Register new user
- `POST /api/users/login/` - Login user
- `GET /api/users/me/` - Get current user
- `GET /api/users/dashboard/` - Get dashboard data

### Services
- `GET /api/services/categories/` - Get service categories
- `GET /api/services/` - Get all services
- `GET /api/services/catalog/` - Get furniture catalog

### Bookings
- `POST /api/bookings/` - Create booking
- `GET /api/bookings/` - Get user bookings
- `PATCH /api/bookings/{id}/status/` - Update booking status

### Payments
- `POST /api/payments/create-order/` - Create payment order
- `POST /api/payments/verify/` - Verify payment
- `GET /api/payments/earnings/` - Get earnings data

## Environment Variables

### Backend (woodly/settings.py)
```python
SECRET_KEY = 'your-secret-key'
DATABASE_NAME = 'woodly_db'
DATABASE_USER = 'postgres'
DATABASE_PASSWORD = 'your-password'
CLOUDINARY_CLOUD_NAME = 'your-cloud-name'
CLOUDINARY_API_KEY = 'your-api-key'
CLOUDINARY_API_SECRET = 'your-api-secret'
RAZORPAY_KEY_ID = 'your-razorpay-key'
RAZORPAY_KEY_SECRET = 'your-razorpay-secret'
```

## Default User Roles

1. **Customer** - Regular users who book carpentry services
2. **Carpenter** - Service providers with profiles and portfolios
3. **Admin** - Platform administrators with full access

## License

This project is proprietary and confidential.

## Support

For support, email support@woodlyapp.com

