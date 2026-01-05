# 🚀 Flux | Real-Time Web Chat Application

Flux is a full-stack, real-time messaging platform built using the MERN stack (MongoDB, Express, React, Node.js). It features a modern, intuitive interface with seamless bidirectional communication powered by Socket.IO, designed to provide a smooth and responsive user experience.

## ✨ Key Features   
* **Real-time Messaging:** Instant one-on-one and group conversations with live updates.

* **Media Support:** Send and receive image messages powered by Cloudinary.

* **Interactive UI:** Typing indicators, message "seen" status, and emoji support.

* **User Management:** Secure signup/login with JWT-based session management and profile customization (bio, profile picture, password updates).

* **Dual Themes:** Fully responsive design with polished Dark and Light modes.

* **State Management:** Lightweight and fast client-side state handling using Zustand.

* **Notifications:** Real-time toast alerts for new messages and system actions.

## 🛠️ Tech Stack
### Frontend
* React (Vite)

* Tailwind CSS (Styling)

* Zustand (State Management)

* Socket.IO-client (Real-time communication)

* React Hot Toast (Notifications)

### Backend
* Node.js & Express.js (Server-side logic)

* MongoDB & Mongoose (Database & ODM)

* Socket.IO (Websocket engine)

* JWT (Secure Authentication)

* Cloudinary (Image storage)

## ⚙️ Installation & Setup
**1. Clone the repository**

```
git clone https://github.com/your-username/flux-web-chat.git  
cd flux-web-chat
```

**2. Backend Setup**
1. Navigate to the backend folder: `cd backend`

2. Install dependencies: `npm install`

3. Create a `.env` file and add your credentials:
```
PORT=5000
MONGODB_URI=your_mongodb_uri
JWT_SECRET=your_secret_key
CLOUDINARY_CLOUD_NAME=your_name
CLOUDINARY_API_KEY=your_key
CLOUDINARY_API_SECRET=your_secret
FRONTEND_URL=http://localhost:5173
```
4. Start the server: `npm start`

**3. Frontend Setup**
1. Navigate to the frontend folder: `cd frontend`

2. Install dependencies: `npm install`

3. Create a `.env` file:

`VITE_BACKEND_URL=http://localhost:5000`

4. Start the development server: `npm run dev`

## 🏗️ Project Structure
```
flux-web-chat/
├── backend/          # Express API, Socket.IO logic, Models, Controllers
└── frontend/         # React App, Tailwind Config, Zustand Stores, Components
```

## 💻 App Screenshots
1. Landing Page - Light Theme
<img src="appScreenshots\landingPageBright.png" alt="Landing Page - Bright Theme" width="720"/>
2. Landing Page - Dark Theme
<img src="appScreenshots\landingPageDark.png" alt="Landing Page - Dark Theme" width="720"/>
3. App SignIn
<img src="appScreenshots\signIn.png" alt="SignIn Page" width="720"/>
4. App SignUp
<img src="appScreenshots\signUp.png" alt="SignUp Page" width="720"/>   
5. App After Login
<img src="appScreenshots\app_Loggedin.png" alt="App After Login" width="720"/>  
6. User Profile Page
<img src="appScreenshots\userProfile.png" alt="User Profile Page" width="720"/>   
