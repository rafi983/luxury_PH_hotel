# Luxury PH Hotel

A luxurious, high-end hotel website built with React, TypeScript, Tailwind CSS, Node.js, Express, and MongoDB.

## Project Structure

```
luxury-ph-hotel/
├── client/          # Frontend (React + Vite + Tailwind)
└── server/          # Backend (Node.js + Express + MongoDB)
```

## Features

- 🏨 Elegant hero section with smooth animations
- 🎨 Luxury design system with premium typography
- 📱 Fully responsive design
- 🚀 Modern tech stack
- 🔧 Well-structured backend ready for expansion

## Getting Started

### Prerequisites

- Node.js (v18 or higher)
- MongoDB (local or Atlas)
- npm or yarn

### Installation

1. Clone the repository
2. Install dependencies for both client and server:

```bash
# Install client dependencies
cd client
npm install

# Install server dependencies
cd ../server
npm install
```

3. Set up environment variables:

Create a `.env` file in the `server/` directory:

```env
PORT=3000
NODE_ENV=development
MONGODB_URI=mongodb://localhost:27017/luxury-ph-hotel
JWT_SECRET=your-secret-key
CLIENT_URL=http://localhost:5173
```

### Running the Application

#### Development Mode

1. Start the backend server:

```bash
cd server
npm run dev
```

The server will run on `http://localhost:3000`

2. Start the frontend client (in a new terminal):

```bash
cd client
npm run dev
```

The client will run on `http://localhost:5173`

### Building for Production

```bash
# Build client
cd client
npm run build

# Build server
cd server
npm run build
npm start
```

## Tech Stack

### Frontend
- React 19
- TypeScript
- Vite
- Tailwind CSS
- React Router
- Axios

### Backend
- Node.js
- Express
- TypeScript
- MongoDB
- Mongoose

## Future Features

- Room booking system
- Room gallery
- Admin dashboard
- Guest reviews
- Authentication & authorization
- Real-time availability

## License

Private project

