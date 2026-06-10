# Bolchaal (बोलचाल) - Modern Chat Application

Bolchaal is a premium, real-time chat application built with a modern tech stack.

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- MongoDB (Local or Atlas)

### Setup Instructions

#### 1. Backend Setup
```bash
cd server
npm install
# Create/Edit .env file with your MongoDB URI and JWT Secret
npm run dev
```

#### 2. Frontend Setup
```bash
cd client
npm install
npm run dev
```

## 📂 Project Structure

- **`/client`**: Next.js 14 frontend with App Router and Vanilla CSS.
- **`/server`**: Node.js & Express backend with Socket.io and Mongoose.

## 🔱 Branching Strategy

This project follows a professional branching model:
- `main`: Production-ready, stable code.
- `develop`: Integration branch for finished features.
- `feature/*`: Active development branches (e.g., `feature/auth-setup`).

## 🛠️ Built With
- **Frontend**: Next.js, React, Lucide Icons, Framer Motion
- **Backend**: Node.js, Express, Socket.io
- **Database**: MongoDB & Mongoose
- **Auth**: JWT & Bcryptjs

## 🌟 Unique Features (Coming Soon)
- Premium Glassmorphism UI
- Real-time presence indicators
- End-to-end focus
- Seamless attachment sharing
