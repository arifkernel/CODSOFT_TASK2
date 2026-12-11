# Task Manager – MERN Stack

A full-stack Task Manager application developed using the MERN stack as part of my Week 3 internship tasks. The application allows users to securely manage personal tasks and upload images through a responsive, dark-themed interface.

## Features

- User registration and login
- JWT-based authentication
- Password hashing using bcrypt
- Protected routes using React Router
- Global authentication state using Context API
- Create, read, update and delete tasks
- Filter tasks by All, Pending and Completed
- User-specific task management
- Image uploading using Multer
- Image preview and display
- File format and size validation
- MongoDB database integration

## Technologies Used

### Frontend
- React.js
- Vite
- Axios
- React Router
- Context API
- CSS

### Backend
- Node.js
- Express.js
- MongoDB
- Mongoose
- JWT
- bcrypt
- Multer

## Project Structure

```text
week-3/
├── backend/
│   └── task-manager-api/
│       ├── middleware/
│       ├── models/
│       ├── routes/
│       ├── uploads/
│       ├── .env.example
│       ├── package.json
│       └── server.js
├── frontend/
│   ├── src/
│   └── package.json
├── .gitignore
└── README.md
```

## Installation and Setup

### Backend Setup

```bash
cd backend/task-manager-api
npm install
```

Create a `.env` file using `.env.example` as a reference.

```env
PORT=5000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret
```

Start the backend server:

```bash
node server.js
```

### Frontend Setup

Open a separate terminal:

```bash
cd frontend
npm install
npm run dev
```

Open http://localhost:5173 in your browser.

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| POST | /api/auth/register | Register user |
| POST | /api/auth/login | Login user |
| GET | /api/auth/profile | User profile |
| GET | /api/tasks | Retrieve tasks |
| POST | /api/tasks | Create task |
| PUT | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |
| POST | /api/upload | Upload image |

## Image Upload

Supported formats: JPG, PNG and WEBP.

Maximum file size: 5 MB.

Images are stored locally on the backend and served through public image URLs. This implementation is intended for demonstration purposes.

## Learning Outcomes

- Full-stack MERN development
- REST API integration
- Authentication and authorization
- React state management
- Database operations
- File uploading and validation
- Frontend and backend integration

## Author

**Arif Rahaman**

B.Tech – Computer Science and Engineering