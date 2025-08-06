# 📝 Personal Notes Manager

A full-stack web application built with the MERN stack that allows users to create, manage, and organize personal notes with Google OAuth authentication.

## 🚀 Features

### Core Features
- **🔐 Google OAuth Authentication** - Secure login with Google OAuth 2.0
- **📝 Notes Management** - Create, read, update, and delete personal notes
- **🔍 Search & Filter** - Real-time search through notes by title, content, or tags
- **📂 Categories** - Organize notes by categories (Personal, Work, Study, Ideas, Other)
- **🎯 Priority Levels** - Set priority levels (Low, Medium, High) for notes
- **📌 Pin Notes** - Pin important notes to the top for quick access

### Bonus Features
- **🏷️ Tags System** - Add and manage custom tags for better organization
- **📱 Responsive Design** - Fully responsive UI that works on all devices
- **🔔 Real-time Notifications** - Toast notifications for all user actions
- **📊 Statistics** - Overview of notes count and category distribution
- **⚡ Real-time Updates** - Instant UI updates without page refresh

## 🛠️ Tech Stack

### Frontend
- **React 18** with TypeScript for type safety
- **Vite** for fast development and building
- **Tailwind CSS** for modern, responsive styling
- **React Router DOM** for client-side routing
- **Axios** for HTTP requests
- **React Hot Toast** for notifications
- **Lucide React** for beautiful icons

### Backend
- **Node.js** with Express.js framework
- **MongoDB** with Mongoose ODM for data modeling
- **Passport.js** with Google OAuth 2.0 strategy
- **JWT** for secure session management
- **Helmet** for security headers
- **Express Rate Limit** for API protection
- **CORS** for cross-origin resource sharing
- **Morgan** for HTTP request logging

### Database Schema
// User Model
{
googleId: String,
email: String (required, unique),
name: String (required),
avatar: String,
provider: String,
preferences: Object,
timestamps: true
}

// Note Model
{
userId: ObjectId (required, indexed),
title: String (required, max: 100),
content: String (required, max: 5000),
category: String (enum),
priority: String (enum),
tags: [String],
isPinned: Boolean,
isArchived: Boolean,
timestamps: true
}


## 📋 Prerequisites

Before running this application, make sure you have the following installed:

- **Node.js** (v16.0.0 or higher)
- **npm** or **yarn**
- **MongoDB** (local installation or MongoDB Atlas account)
- **Google OAuth 2.0 credentials**

## 🔧 Installation & Setup

### 1. Clone the Repository

git clone https://github.com/priyanshushrma01/Personal-Notes-Manager-Assignment
cd personal-notes-manager

### 2. Backend Setup

cd backend
npm install

Create a `.env` file in the backend directory:

NODE_ENV=development
PORT=5000
MONGODB_URI=mongodb://localhost:27017/personal-notes-manager
JWT_SECRET=your-super-secret-jwt-key-make-it-long-and-complex-for-security
SESSION_SECRET=your-session-secret-key-should-be-different-from-jwt

Google OAuth Configuration
GOOGLE_CLIENT_ID=your-google-client-id-from-console
GOOGLE_CLIENT_SECRET=your-google-client-secret-from-console


CLIENT_URL=http://localhost:5173
SERVER_URL=http://localhost:5000


### 3. Frontend Setup

cd ../frontend
npm install

Create a `.env` file in the frontend directory:

VITE_API_URL=http://localhost:5000/api

### 4. Google OAuth Setup

#### Step 4.1: Google Cloud Console Configuration

1. Go to the [Google Cloud Console](https://console.cloud.google.com/)
2. Create a new project or select an existing one
3. Enable the **Google+ API** or **People API**
4. Navigate to **Credentials** → **Create Credentials** → **OAuth 2.0 Client IDs**

#### Step 4.2: Configure OAuth Consent Screen

1. Go to **OAuth consent screen**
2. Choose **External** user type
3. Fill in required fields:
   - **Application name**: Personal Notes Manager
   - **User support email**: Your email
   - **Developer contact information**: Your email
4. Add scopes: `email`, `profile`, `openid`
5. Add test users if in development mode

#### Step 4.3: Create OAuth 2.0 Credentials

1. **Application type**: Web application
2. **Name**: Personal Notes Manager
3. **Authorized JavaScript origins**: 
   - `http://localhost:5173` (for development)
   - Your production domain (if deploying)
4. **Authorized redirect URIs**:
   - `http://localhost:5000/api/auth/google/callback`
   - Your production API domain + `/api/auth/google/callback` (if deploying)

5. Copy the **Client ID** and **Client Secret** to your backend `.env` file

### 5. Database Setup

#### Option A: Local MongoDB
Install MongoDB locally
On macOS with Homebrew:
brew tap mongodb/brew
brew install mongodb-community

Start MongoDB service
brew services start mongodb/brew/mongodb-community

MongoDB will run on mongodb://localhost:27017

#### Option B: MongoDB Atlas (Cloud)
1. Create a free account at [MongoDB Atlas](https://www.mongodb.com/atlas)
2. Create a new cluster
3. Get the connection string
4. Update `MONGODB_URI` in your backend `.env` file:
MONGODB_URI=mongodb+srv://username:password@cluster0.xxxxx.mongodb.net/personal-notes-manager

## 🚀 Running the Application

### Development Mode

1. **Start the Backend Server:**
cd backend
npm run dev
The backend will run on `http://localhost:5000`

2. **Start the Frontend Development Server:**
cd frontend
npm run dev
The frontend will run on `http://localhost:5173`

3. **Open your browser and navigate to `http://localhost:5173`**

### Production Mode

1. **Build the Frontend:**
cd frontend
npm run build

2. **Start the Backend Server:**
cd backend
npm start

## 📱 Usage

### Getting Started
1. **Login**: Click "Continue with Google" to authenticate
2. **Dashboard**: View your personal dashboard with notes overview
3. **Create Notes**: Click "New Note" to create a new note with title, content, category, priority, and tags
4. **Search**: Use the search bar to find specific notes
5. **Filter**: Use the sidebar to filter notes by category
6. **Pin Notes**: Click the pin icon to pin important notes to the top
7. **Edit Notes**: Click on any note card to edit it
8. **Delete Notes**: Use the delete button to remove notes

### Advanced Features
- **Categories**: Organize notes into Personal, Work, Study, Ideas, or Other
- **Priority Levels**: Set Low, Medium, or High priority for your notes
- **Tags**: Add custom tags for better organization and searchability
- **Statistics**: View note counts and distribution in the sidebar
- **Responsive Design**: Use on desktop, tablet, or mobile devices

## 🔐 API Endpoints

### Authentication Routes
GET /api/auth/google # Initiate Google OAuth
GET /api/auth/google/callback # OAuth callback handler
GET /api/auth/me # Get current user info
POST /api/auth/logout # Logout user
PUT /api/auth/preferences # Update user preferences


### Notes Routes
GET /api/notes # Get all user notes (with query params)
POST /api/notes # Create a new note
GET /api/notes/:id # Get specific note
PUT /api/notes/:id # Update note
DELETE /api/notes/:id # Delete note
PATCH /api/notes/:id/pin # Toggle pin status
PATCH /api/notes/:id/archive # Toggle archive status
GET /api/notes/archived # Get archived notes
GET /api/notes/stats/overview # Get notes statistics


### Query Parameters for GET /api/notes
- `page` - Page number for pagination
- `limit` - Number of notes per page
- `category` - Filter by category
- `search` - Search in title, content, and tags
- `sortBy` - Sort field (createdAt, updatedAt, title, priority)
- `sortOrder` - Sort direction (asc, desc)

## 🛡️ Security Features

- **OAuth 2.0 Authentication** - Secure Google authentication
- **JWT Session Management** - Stateless authentication tokens
- **Rate Limiting** - API endpoint protection against abuse
- **CORS Configuration** - Cross-origin request security
- **Input Validation** - Server-side validation for all inputs
- **XSS Protection** - Content Security Policy headers
- **Environment Variables** - Sensitive data protection
- **User Data Isolation** - Each user can only access their own notes

## 🗂️ Project Structure

personal-notes-manager/
├── backend/
│ ├── config/
│ │ └── passport.js # Passport OAuth configuration
│ ├── middleware/
│ │ ├── auth.js # JWT authentication middleware
│ │ ├── validation.js # Input validation middleware
│ │ └── rateLimiter.js # Rate limiting configuration
│ ├── models/
│ │ ├── User.js # User data model
│ │ └── Note.js # Note data model
│ ├── routes/
│ │ ├── auth.js # Authentication routes
│ │ └── notes.js # Notes CRUD routes
│ ├── .env # Environment variables
│ ├── .gitignore # Git ignore rules
│ ├── package.json # Backend dependencies
│ └── server.js # Express server entry point
├── frontend/
│ ├── public/
│ │ └── index.html # HTML template
│ ├── src/
│ │ ├── components/
│ │ │ ├── Layout/
│ │ │ │ ├── Header.tsx # App header with search
│ │ │ │ └── Sidebar.tsx # Navigation sidebar
│ │ │ ├── Notes/
│ │ │ │ ├── NoteCard.tsx # Individual note display
│ │ │ │ └── NoteModal.tsx # Note create/edit modal
│ │ │ └── Common/
│ │ │ └── LoadingSpinner.tsx # Loading indicator
│ │ ├── contexts/
│ │ │ ├── AuthContext.tsx # Authentication state
│ │ │ └── NotesContext.tsx # Notes state management
│ │ ├── pages/
│ │ │ ├── Login.tsx # Login page
│ │ │ ├── AuthSuccess.tsx # OAuth success handler
│ │ │ └── Dashboard.tsx # Main dashboard
│ │ ├── services/
│ │ │ └── api.ts # API communication layer
│ │ ├── types/
│ │ │ └── index.ts # TypeScript type definitions
│ │ ├── App.tsx # Main React component
│ │ ├── main.tsx # React entry point
│ │ └── index.css # Global styles
│ ├── .env # Environment variables
│ ├── .gitignore # Git ignore rules
│ ├── package.json # Frontend dependencies
│ ├── tailwind.config.js # Tailwind CSS configuration
│ ├── tsconfig.json # TypeScript configuration
│ └── vite.config.ts # Vite build configuration
├── .gitignore # Root git ignore
├── package.json # Root package.json for scripts
└── README.md # This file

