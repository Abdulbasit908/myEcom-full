E-Commerce App (Gemini Store)
A full-stack E-commerce application built with React, Vite, and Firebase. This project features a secure checkout system, real-time admin dashboard, and a dark/light mode UI.

✨ Features
Secure Authentication: Google Sign-in and Email/Password authentication via Firebase.

Admin Dashboard: Real-time stats for products, orders, and users. Includes revenue calculation for delivered orders.

Product Management: Admin can add, edit, and delete products with real-time updates.

Advanced Checkout: Secure checkout flow with Cash on Delivery (COD) and form validation.

Persistent Cart: Redux-managed shopping cart with local storage persistence.

Dark Mode: Fully responsive UI with seamless Dark/Light mode transition.

Security: Role-based access control (Admin vs. User) with Firestore Security Rules.

🛠️ Tech Stack
Frontend: React.js (Vite)

State Management: Redux Toolkit & React Context API

Database & Auth: Firebase (Firestore & Auth)

Styling: Tailwind CSS & React Icons

Routing: React Router DOM

Notifications: React Toastify

🚀 Getting Started
1. Prerequisites
Node.js installed

Firebase Project created

2. Installation
Clone the repository and install dependencies:

Bash
git clone <your-repo-link>
cd <folder-name>
npm install
3. Environment Variables
Create a .env file in the root directory and add your Firebase credentials:

Code snippet
VITE_FIREBASE_API_KEY=your_api_key
VITE_FIREBASE_AUTH_DOMAIN=your_auth_domain
VITE_FIREBASE_PROJECT_ID=your_project_id
VITE_FIREBASE_STORAGE_BUCKET=your_storage_bucket
VITE_FIREBASE_MESSAGING_SENDER_ID=your_sender_id
VITE_FIREBASE_APP_ID=your_app_id
4. Run Locally
Bash
npm run dev
📦 Deployment
Production Build
To create an optimized production build:

Bash
npm run build
Deploying to Vercel
Push your code to GitHub (ensure .env is in .gitignore).

Import the project in Vercel.

Add the Environment Variables from your .env file in Vercel settings.

Add your Vercel domain to Firebase Console > Authentication > Authorized Domains.

🛡️ Firestore Security Rules
Ensure your Firestore rules are set to production mode to protect user data and restrict Admin-only actions.