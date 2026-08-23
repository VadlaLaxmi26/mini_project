# 🪵 Woodly – Digital Carpentry Service Platform

Woodly is a modern full-stack web application designed to connect **customers with skilled carpenters**. The platform simplifies the process of finding carpentry services, booking carpenters, managing orders, making payments, and tracking service progress.

## 🚀 Features

### 👤 Customer Features

* User registration and login
* Browse carpentry services
* Explore furniture catalogs
* Search and select carpenters
* Book carpentry services
* Track booking and order status
* Add items to cart
* Wishlist functionality
* Schedule appointments
* Secure online payments
* Ratings and reviews
* View booking history

### 🪚 Carpenter Features

* Create and manage professional profiles
* Showcase services and portfolios
* Manage customer bookings
* Update availability
* Track service requests
* Manage appointment schedules
* View customer reviews
* Track earnings

### 🛠️ Admin Features

* Manage customers and carpenters
* Manage services and categories
* Monitor bookings
* Manage payments
* Handle reviews and feedback
* Manage advertisements and featured listings
* View platform analytics and dashboards

---

## 🧰 Tech Stack

### Frontend

* React.js
* Vite
* React Router DOM
* Axios
* Tailwind CSS
* Framer Motion
* Chart.js
* React Chart.js 2
* React Icons
* Lucide React

### Backend

* Django
* Django REST Framework
* JWT Authentication
* PostgreSQL
* Cloudinary
* Razorpay

---

## 📁 Project Structure

```text
Woodly/
│
├── backend/
│   ├── woodly/                 # Main Django project
│   ├── users/                  # User management
│   ├── services/               # Services and furniture catalog
│   ├── bookings/               # Booking management
│   ├── payments/               # Payment management
│   ├── manage.py
│   ├── requirements.txt
│   └── .env.example
│
├── Frontend/
│   ├── src/
│   │   ├── components/         # Reusable React components
│   │   ├── pages/              # Application pages
│   │   ├── services/           # API integration
│   │   ├── App.jsx
│   │   └── main.jsx
│   │
│   ├── package.json
│   └── vite.config.js
│
└── README.md
```

---

# ⚙️ Installation and Setup

## Prerequisites

Make sure the following software is installed:

* Python 3.10 or higher
* Node.js 18 or higher
* PostgreSQL
* Git

---

## 🔧 Backend Setup

### 1. Navigate to the backend folder

```bash
cd backend
```

### 2. Create a virtual environment

```bash
python -m venv venv
```

### 3. Activate the virtual environment

#### Windows

```bash
venv\Scripts\activate
```

#### Linux / macOS

```bash
source venv/bin/activate
```

### 4. Install dependencies

```bash
pip install -r requirements.txt
```

### 5. Configure environment variables

Create a `.env` file inside the backend directory and add the required configuration.

Example:

```env
SECRET_KEY=your_secret_key

DATABASE_NAME=woodly_db
DATABASE_USER=postgres
DATABASE_PASSWORD=your_password
DATABASE_HOST=localhost
DATABASE_PORT=5432

CLOUDINARY_CLOUD_NAME=your_cloud_name
CLOUDINARY_API_KEY=your_api_key
CLOUDINARY_API_SECRET=your_api_secret

RAZORPAY_KEY_ID=your_razorpay_key
RAZORPAY_KEY_SECRET=your_razorpay_secret
```

### 6. Run database migrations

```bash
python manage.py makemigrations
python manage.py migrate
```

### 7. Create an admin user

```bash
python manage.py createsuperuser
```

### 8. Start the backend server

```bash
python manage.py runserver
```

The backend server will run at:

```text
http://localhost:8000/
```

---

# 💻 Frontend Setup

### 1. Navigate to the frontend directory

```bash
cd Frontend
```

### 2. Install dependencies

```bash
npm install
```

### 3. Start the development server

```bash
npm run dev
```

The frontend application will typically run at:

```text
http://localhost:5173/
```

---

# 🔌 API Modules

## Authentication

```text
POST /api/users/register/
POST /api/users/login/
GET  /api/users/me/
GET  /api/users/dashboard/
```

## Services

```text
GET /api/services/categories/
GET /api/services/
GET /api/services/catalog/
```

## Bookings

```text
POST  /api/bookings/
GET   /api/bookings/
PATCH /api/bookings/{id}/status/
```

## Payments

```text
POST /api/payments/create-order/
POST /api/payments/verify/
GET  /api/payments/earnings/
```

---

# 👥 User Roles

### Customer

Customers can:

* Browse carpentry services
* Search for carpenters
* Book services
* Schedule appointments
* Make payments
* Track bookings
* Submit ratings and reviews

### Carpenter

Carpenters can:

* Create professional profiles
* Manage services
* Handle bookings
* Update availability
* Manage appointments
* View reviews and earnings

### Admin

Administrators can:

* Manage users
* Manage carpenters
* Monitor bookings
* Manage services
* Handle payments
* Monitor platform activities

---

# 🗄️ Database

The project uses **PostgreSQL** as the primary database.

Create a database:

```sql
CREATE DATABASE woodly_db;
```

Update the database credentials in your environment configuration before running migrations.

---

# 🔐 Authentication

Woodly uses **JWT (JSON Web Token)** authentication.

The authentication flow includes:

1. User registration
2. User login
3. JWT access token generation
4. Protected API access
5. Role-based access for Customers, Carpenters, and Admins

---

# 📦 Main Dependencies

### Backend

```text
Django
Django REST Framework
Simple JWT
django-cors-headers
Cloudinary
PostgreSQL
python-dotenv
Pillow
Razorpay
django-phonenumber-field
phonenumbers
```

### Frontend

```text
React
Vite
Axios
React Router DOM
Tailwind CSS
Framer Motion
Chart.js
React Icons
Lucide React
```

---

# 🎯 Future Enhancements

* Real-time chat between customers and carpenters
* AI-based furniture design recommendations
* Location-based carpenter search
* Advanced analytics dashboard
* Mobile application
* Notification system
* Live order tracking
* Multi-language support

---

# 📸 Project Purpose

The main objective of **Woodly** is to digitize and simplify the traditional carpentry service process.

The platform provides a centralized system where:

> **Customers can easily find skilled carpenters, compare services, book appointments, and track their orders, while carpenters can manage their services, customers, and bookings efficiently.**

---

# 👨‍💻 How to Run the Complete Project

Open two terminals.

### Terminal 1 – Backend

```bash
cd backend
venv\Scripts\activate
python manage.py runserver
```

### Terminal 2 – Frontend

```bash
cd Frontend
npm install
npm run dev
```

Then open:

```text
Frontend: http://localhost:5173/
Backend:  http://localhost:8000/
```

---

## 📄 License

This project is developed for educational and project purposes.

---

## ⭐ Support

If you like this project, consider giving it a **star ⭐** on GitHub!

**Woodly – Connecting Customers with Skilled Carpenters 🪵🛠️**
