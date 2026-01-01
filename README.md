# Healthcare Referral Server

This is the backend server for the Healthcare Referral Management System. It provides RESTful APIs for organization management, user authentication, and referral tracking.

## Table of Contents
- [Prerequisites](#prerequisites)
- [Installation](#installation)
- [Configuration](#configuration)
- [Database Setup](#database-setup)
- [Running the Server](#running-the-server)
- [API Endpoints](#api-endpoints)

## Prerequisites

Before you begin, ensure you have met the following requirements:
- **Node.js**: v18 or higher recommended.
- **npm** or **yarn**: Package manager.
- **PostgreSQL**: A running PostgreSQL instance.

## Installation

1. **Clone the repository** (if applicable) or navigate to the server directory:
   ```bash
   cd "Healthcare Referral/HC server"
   ```

2. **Install dependencies**:
   ```bash
   npm install
   ```

## Configuration

1. **Environment Variables**:
   Copy the example environment file to create your local `.env` file:
   ```bash
   cp .env.example .env
   ```

2. **Edit `.env`**:
   Open `.env` and configure the following variables:
   - `PORT`: Server port (default: 5000)
   - `CORS_ORIGIN`: Frontend URL (e.g., http://localhost:5173)
   - `DATABASE_URL`: PostgreSQL connection string.
     Example: `postgresql://username:password@localhost:5432/healthcare_referral_db`
   - `JWT_SECRET`: Secret key for JWT signing.
   - `COOKIE_SECRET`: Secret key for cookie signing.

## Database Setup

This project uses [Prisma](https://www.prisma.io/) as the ORM.

1. **Generate Prisma Client**:
   ```bash
   npx prisma generate
   ```

2. **Run Migrations**:
   Apply the database schema to your PostgreSQL database:
   ```bash
   npx prisma migrate dev --name init
   ```
   *Note: This command will create the tables defined in `prisma/schema.prisma`.*

## Running the Server

- **Development Mode** (with hot-reloading using nodemon):
  ```bash
  npm start
  ```
  The server will start on the port defined in your `.env` file (default: 5000).

## API Endpoints

The server exposes the following main route groups:

### Authentication (`/api/auth`)
- `POST /register`: Register a new organization/user.
- `POST /login`: Authenticate an existing user.
- `POST /logout`: Log out the current user.
- `GET /me`: Get current user profile.

### Organizations (`/api/organizations`)
- `GET /`: List all organizations.
- `GET /:id`: Get details of a specific organization.
- `PUT /:id/coverage`: Update coverage areas.

### Referrals (`/api/referrals`)
- `POST /`: Create a new referral.
- `GET /`: Get referrals (sent/received).
- `PATCH /:id/status`: Update the status of a referral.

## Project Structure

```
src/
├── config/        # Configuration files
├── controller/    # Route controllers
├── middlewares/   # Express middlewares (Auth, Validation, etc.)
├── models/        # (Prisma models are in prisma/schema.prisma)
├── routes/        # API route definitions
├── util/          # Utility functions
├── validation/    # Zod/Joi validation schemas
└── index.js       # App entry point
```
