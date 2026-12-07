# 📚 Knowledge Vault

**Knowledge Vault** is a full-stack MERN application that helps users organize, manage, and access their learning resources in one place. Users can save resources, organize them into collections, search and filter their library, and mark useful resources as favourites.

The project focuses on building a practical resource-management platform with secure authentication and RESTful APIs.

## ✨ Features

### 🔐 Authentication & User Management
- User registration and login.
- JWT-based authentication.
- Access token and refresh token handling.
- Secure password hashing using bcrypt.
- Logout and current-user retrieval.
- Change password and update account details.
- Profile avatar upload and removal using Cloudinary and Multer.

### 📖 Resource Management
- Create, retrieve, update, and delete resources.
- Store resource details such as title, description, category, tags, type, and URL.
- Support different resource types: PDF, video, link, and note.
- Set resource visibility to public or private.
- Verify resource ownership before performing protected operations.

### 📁 Collection Management
- Create, retrieve, update, and delete collections.
- Add resources to collections.
- Remove resources from collections.
- Retrieve collection details with associated resources.
- Manage collection visibility.

### 🔎 Search & Discovery
- Search resources by title, category, and tags.
- Filter resources by category, type, and visibility.
- Pagination to retrieve resources in smaller batches.
- Sorting resources by title and creation date.

### ⭐ Favourites
- Toggle favourite status for individual resources.
- Mark and unmark resources as favourites.

## 🛠️ Tech Stack

| Category | Technologies |
|---|---|
| Frontend | React, TypeScript, Vite |
| Styling | Tailwind CSS |
| Backend | Node.js, Express.js |
| Database | MongoDB |
| ODM | Mongoose |
| Authentication | JWT, bcrypt |
| File Uploads | Multer, Cloudinary |
| API Testing | Postman |
| Version Control | Git, GitHub |

## 🏗️ Project Architecture

The application follows a client-server architecture.

```text
Knowledge-Vault/
│
├── client/
│   └── vite-project/
│       ├── src/
│       │   ├── components/
│       │   ├── pages/
│       │   ├── services/
│       │   └── ...
│       └── package.json
│
└── server/
    ├── controllers/
    ├── models/
    ├── routes/
    ├── middleware/
    ├── utils/
    ├── app.js
    └── package.json
```

*The directory structure may evolve as development continues.*

## ⚙️ Getting Started

### 1. Clone the repository

```bash
git clone <YOUR_GITHUB_REPOSITORY_URL>
cd Knowledge-Vault
```

### 2. Backend Setup

```bash
cd server
npm install
```

Create a `.env` file in the backend directory and configure the required environment variables:

```env
PORT=
MONGODB_URI=
ACCESS_TOKEN_SECRET=
REFRESH_TOKEN_SECRET=
CLOUDINARY_CLOUD_NAME=
CLOUDINARY_API_KEY=
CLOUDINARY_API_SECRET=
```

Use the exact environment variable names expected by your backend configuration.

Start the backend:

```bash
npm run dev
```

### 3. Frontend Setup

```bash
cd client/vite-project
npm install
npm run dev
```

Open the local URL provided by Vite in your browser.

## 🔌 API Capabilities

| Module | Operations |
|---|---|
| Authentication | Register, login, logout, refresh tokens, profile management |
| Resources | CRUD, search, filtering, pagination, sorting, favourites |
| Collections | CRUD, add resources, remove resources |

Protected endpoints use JWT authentication.

## 🔒 Security & Backend Practices

- JWT-based route protection through authentication middleware.
- Password hashing with bcrypt.
- Resource and collection ownership verification.
- MongoDB ObjectId validation.
- Mongoose schema validation.
- Environment variables for sensitive configuration.
- Centralized asynchronous error handling.

## 🎯 Project Goals

Knowledge Vault is being developed to strengthen practical full-stack development skills, including:

- Designing RESTful APIs.
- Building secure authentication workflows.
- Working with MongoDB relationships and population.
- Implementing search, filtering, sorting, and pagination.
- Managing reusable backend controllers and middleware.
- Integrating frontend and backend services.

## 👨‍💻 Author

**Krish Shah**


---
## © Copyright

Copyright © 2026 Krishna Shah. All rights reserved.

The source code of Knowledge Vault is proprietary.
Unauthorized copying, modification, redistribution,
or commercial use is prohibited without prior
written permission from the author.

*Knowledge Vault — Your learning resources, organized in one place.*