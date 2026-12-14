
# Task Management System

## Project Overview

Task Management System is a REST API developed using Node.js, Express.js and MongoDB.

It allows users to create, view, update, delete, search and filter tasks.

## Technologies Used

- Node.js
- Express.js
- MongoDB
- Mongoose
- dotenv
- Nodemon
- Postman
- Git and GitHub

## Features

1. Create tasks
2. View all tasks
3. View a single task
4. Update tasks
5. Delete tasks
6. Filter tasks by status
7. Filter tasks by priority
8. Search tasks by title
9. Sort tasks
10. Task statistics
11. Input validation
12. Error handling

## Installation

Clone the repository:

git clone YOUR_GITHUB_REPOSITORY_URL

Install dependencies:

npm install

Create a .env file:

PORT=5000
MONGO_URI=your_mongodb_connection_string

Start the application:

npm run dev

## API Endpoints

| Method | Endpoint | Purpose |
|--------|----------|---------|
| GET | / | Server status |
| POST | /api/tasks | Create task |
| GET | /api/tasks | Get all tasks |
| GET | /api/tasks/:id | Get single task |
| PATCH | /api/tasks/:id | Update task |
| DELETE | /api/tasks/:id | Delete task |
| GET | /api/tasks/stats | Task statistics |

## Query Parameters

- status
- priority
- search
- sort

## Database

MongoDB

## AI Usage

AI tools were used for understanding code,
debugging and project documentation.
The code was reviewed and tested.

## Author

Your Name
