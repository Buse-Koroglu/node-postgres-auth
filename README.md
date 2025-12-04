# Node.js + PostgreSQL Authentication System (Docker Compose)

This project is a **simple registration and login system** built with **Node.js**. Users can register, log in, and after logging in, they are redirected to a personalized welcome page. The entire application runs in **Docker Compose** with two containers:

1. **PostgreSQL Container** – for database operations  
2. **Node.js Container** – backend application

---

## Features

- User registration and login system  
- Passwords are hashed using **bcrypt**  
- User authentication is handled with **JWT**, stored as an **httpOnly cookie** (not exposed to the client)  
- Node.js application and PostgreSQL run in isolated containers via Docker Compose  
- Frontend with HTML and JS for user interaction  
- Sensitive information (DB credentials, JWT secret) managed through a `.env` file  
- `.dockerignore` prevents unnecessary files (e.g., `node_modules`) from being included in the container  

---

## Installation and Running

### Requirements

- Docker and Docker Compose installed  
- Node.js and npm **not required** (runs inside container)  

### Steps

1. Clone the repository:
```bash
git clone https://github.com/Buse-Koroglu/node-postgres-auth
cd node-postgres-auth

2. Create a .env file and add PostgreSQL and JWT credentials:

POSTGRES_USER=myuser
POSTGRES_PASSWORD=mypassword
POSTGRES_DB=register_db
POSTGRES_HOST=db
JWT_SECRETKEY=mysecretkey


3. Start the containers with Docker Compose:

docker compose up --build

4. DATABASE SETUP
After the containers are up, you need to create the users table in PostgreSQL:

CREATE TABLE IF NOT EXISTS users (
  id SERIAL PRIMARY KEY,
  username VARCHAR(200) UNIQUE NOT NULL,
  password VARCHAR(255) NOT NULL
);


You can execute this inside the PostgreSQL container:

docker exec -it db-container psql -U myuser -d register_db


This command will launch two containers:

db → PostgreSQL

register-login-app → Node.js backend

Access the application in your browser:

http://localhost:5000
```

### Project Structure
```bash
node-postgres-auth/
│
├─ public/           # HTML, CSS, frontend files
│   ├─ home.html
│   ├─ home.css
│   ├─ login.html
│   ├─ login.css
│   ├─ register.html
│   ├─ register.css
│   ├─ user.html
│   ├─ user.css
│
├─ app.js            # Node.js application code
├─ server.js         # Entry point to start the server
├─ Dockerfile        # Node.js container build file
├─ docker-compose.yml
├─ .env              # Environment variables
├─ .dockerignore

```

# Technologies Used

1. **Node.js** – Backend

2. **Express.js** – HTTP server and routing

3. **PostgreSQL** – Database

4. **Docker & Docker Compose** – Container management

5. JWT – User authentication (stored in httpOnly cookie)

6. bcrypt – Password security

7. HTML/CSS/JS – Simple frontend

# Usage

### Register

- Go to /register page

- Enter a username and password

- Passwords are hashed using bcrypt and securely stored in the database

### Login

- Go to /login page

- Enter username and password

- If login is successful, a JWT is created and stored as an httpOnly cookie

- User is redirected to /user page automatically

### Welcome Page

- /user page verifies the JWT from the cookie

- The user's username is displayed on the page

- Token is handled securely by the backend and not exposed in the frontend


