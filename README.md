# 🎉 EventZen – Event Management System

A scalable **Event Management System** built using **Microservices Architecture** to simplify event planning, booking, venue management, vendor coordination, and attendee tracking.

The application provides separate interfaces for **Users** and **Administrators**, ensuring secure access with role-based authentication while enabling efficient event management.

---

## 📌 Features

### 👤 User Features

- User Registration & Login
- JWT-based Authentication
- Browse and Search Events
- Book Events
- Manage Attendees
- View Booking History
- Cancel Bookings
- Request New Events
- Track Event Request Status
- Update User Profile

### 👨‍💼 Administrator Features

- Dashboard with Analytics
- Create, Update and Delete Events
- Manage Venues
- Manage Vendors
- Approve or Reject Bookings
- Review Event Requests
- Manage Users
- Role-Based Access Control

---

# 🏗️ System Architecture

The application follows a **Microservices Architecture**, where each service is independently developed and maintained.

```
React Frontend
       │
 REST APIs
       │
 ├── Authentication Service (Spring Boot)
 ├── Event & Booking Service (Spring Boot)
 └── Venue & Vendor Service (Node.js)
       │
     MySQL Database
```

---

# 🛠️ Tech Stack

## Frontend

- React.js
- HTML
- CSS
- JavaScript

## Backend

- Spring Boot
- Node.js
- REST APIs

## Database

- MySQL

## Authentication

- JWT (JSON Web Token)

## Tools

- Git
- GitHub
- Postman
- IntelliJ IDEA
- Visual Studio Code

---

# 📂 Modules

- User Management
- Event Management
- Booking Management
- Attendee Management
- Venue Management
- Vendor Management
- Event Request Management
- Admin Dashboard

---

# 📊 Key Features

✔ Microservices Architecture

✔ Role-Based Authentication

✔ JWT Security

✔ REST API Integration

✔ Event Booking Workflow

✔ Venue & Vendor Management

✔ Attendee Tracking

✔ Booking Approval System

✔ Event Request Management

✔ Responsive React Interface

---

# 📁 Project Structure

```
eventzen-microservices
│
├── frontend/
│   ├── React Application
│
├── auth-service/
│   ├── Spring Boot
│
├── event-service/
│   ├── Spring Boot
│
├── venue-vendor-service/
│   ├── Node.js
│
├── database/
│
└── README.md
```

---

# 🚀 Installation

## Clone the repository

```bash
git clone https://github.com/yashuurala/eventzen-microservices.git
```

## Navigate into the project

```bash
cd eventzen-microservices
```

## Install dependencies

### Frontend

```bash
cd frontend
npm install
npm start
```

### Spring Boot Services

Run each Spring Boot service from IntelliJ IDEA or using Maven.

```bash
mvn spring-boot:run
```

### Node Service

```bash
npm install
npm start
```

---

# 🔐 Authentication

The application uses **JWT (JSON Web Token)** for secure authentication.

- User Login
- Token Generation
- Protected APIs
- Role-Based Authorization

---

# 📸 Screenshots

- Login Page
<img width="881" height="538" alt="image" src="https://github.com/user-attachments/assets/82099aa8-c10c-4cdd-b543-c985febee91d" />
- Events Page
<img width="908" height="1132" alt="image" src="https://github.com/user-attachments/assets/7c5644e1-b7e9-4b77-af44-e0d78676c0d8" />
- Venue Management
<img width="940" height="545" alt="image" src="https://github.com/user-attachments/assets/89f8ccd8-6170-4ace-92c9-eb4d515ffb72" />
- Vendor Management
<img width="940" height="529" alt="image" src="https://github.com/user-attachments/assets/0e6eabae-8027-4a86-a4ba-85e6927e7687" />
- Booking Management
<img width="940" height="456" alt="image" src="https://github.com/user-attachments/assets/76133010-2024-4f1d-a472-97e9b203e82b" />
- Event Request
<img width="940" height="640" alt="image" src="https://github.com/user-attachments/assets/06c9da81-2df0-4dd1-88ef-77eae57941e2" />
- Admin Dashboard
<img width="898" height="1454" alt="image" src="https://github.com/user-attachments/assets/dc095827-38f1-4f7b-8d96-e7c71144cfb0" />



---

## ⭐ If you found this project useful, consider giving it a star.
