Event Management System
# Overview

The Event Management System is a full-stack web application designed to simplify the process of creating, managing, and registering for events. The platform allows organizers to publish events while users can explore, filter, and register for them easily.

The system supports real-time notifications, secure authentication, and automated email workflows, making event management efficient and scalable.

# Key Features
Role-based access for Admin, Organizer, and Users
JWT authentication for secure login and authorization
Create, update, delete, and manage events
Search and filter functionality for browsing events
Real-time event notifications
CSV export for event registrations
Automated email notifications using Nodemailer
Fully responsive UI built with Tailwind CSS

# Tech Stack
Frontend
React.js
Tailwind CSS
JavaScript
Axios
Backend
Node.js
Express.js
Database
MongoDB
Other Tools
JWT Authentication
Nodemailer (email automation)
REST APIs

# Project Highlights
Developed 20+ REST APIs for event management operations
Built 15 frontend pages and 31 reusable React components
Supports 500+ event listings with advanced search and filtering
Implemented CSV export for registration data
Automated email workflows using Nodemailer

📂 Project Structure
Event-Management-System
│
├── client
│   ├── src
│   │   ├── components
│   │   ├── pages
│   │   ├── services
│   │   └── App.js
│
├── server
│   ├── controllers
│   ├── routes
│   ├── models
│   ├── middleware
│   └── server.js
│
├── config
├── package.json
└── README.md

⚙ Installation & Setup
1️. Clone the repository
git clone https://github.com/yourusername/event-management-system.git
2️. Navigate to the project folder
cd event-management-system
3️. Install dependencies
Frontend

cd client
npm install

Backend

cd server
npm install

4️. Configure Environment Variables

Create a .env file in the server folder.

Example:

PORT=5000
MONGO_URI=your_mongodb_connection
JWT_SECRET=your_secret_key
EMAIL_USER=your_email
EMAIL_PASS=your_email_password

5️. Run the application

Start backend

npm run server

Start frontend

npm start

Open in browser:

http://localhost:3000

👨‍💻 Author

Manpreet
