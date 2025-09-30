# AuthImageX 🛡️📷

AuthImageX is a secure Node.js + Express backend API for user authentication, role-based access control (RBAC), and image upload management. Built with scalability and security in mind, it supports protected routes, admin access, and file uploads using `multer`.

---

## 🚀 Features

- 🔐 User Registration & Login with JWT Authentication
- 🔄 Password Change Functionality
- 👮 Role-Based Access Control (Admin Middleware)
- 📤 Image Upload Support (using Multer)
- 🖼️ Fetch Uploaded Images (authenticated route)
- 🌐 Modular Route Structure (auth, admin, image, home)
- 📁 MongoDB Integration with Mongoose
- 🌱 Environment Variable Support with dotenv

---

## 🏗️ Project Structure

├── routes/
│ ├── auth-routes.js
│ ├── admin-routes.js
│ ├── home-routes.js
│ └── image-routes.js
├── middleware/
│ ├── auth-middleware.js
│ ├── admin-middleware.js
│ └── upload-middleware.js
├── controller/
│ ├── auth-controller.js
│ └── image-controller.js
├── database/
│ └── db.js
├── .env
├── server.js
└── package.json


---

## 🛠️ Installation

```bash
# Clone the repository
git clone https://github.com/your-username/authimagex.git
cd authimagex

# Install dependencies
npm install

# Set up environment variables
cp .env.example .env

⚙️ Environment Variables

Create a .env file in the root directory with the following:

PORT=4000
MONGO_URI=your_mongodb_connection_string
JWT_SECRET=your_jwt_secret_key

📡 Running the Server
# Start the server
npm start

# Or run in development mode
npm run dev
Server will start on http://localhost:4000 (or as defined in .env).


📬 API Endpoints
| Method | Endpoint                   | Description                     |
| ------ | -------------------------- | ------------------------------- |
| POST   | `/api/auth/register`       | Register a new user             |
| POST   | `/api/auth/login`          | Login and get JWT               |
| POST   | `/api/auth/changepassword` | Change password (auth required) |

🏠 Home (Protected)
| Method | Endpoint            | Description               |
| ------ | ------------------- | ------------------------- |
| GET    | `/api/home/welcome` | Welcome message with user |

🛡️ Admin
| Method | Endpoint             | Description            |
| ------ | -------------------- | ---------------------- |
| GET    | `/api/admin/welcome` | Admin-only access page |

📷 Image Management
| Method | Endpoint            | Description               |
| ------ | ------------------- | ------------------------- |
| POST   | `/api/image/upload` | Upload image (admin only) |
| GET    | `/api/image/get`    | Get all uploaded images   |


