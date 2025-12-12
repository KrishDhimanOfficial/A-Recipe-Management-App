# DISHDESK - A Recipe Management App

DishDesk is a full-stack recipe management application built with the MERN stack (PostgreSQL, Express, React, Node.js). It allows users to manage recipes, ingredients, and more.

## Prerequisites

Before running the application, ensure you have the following installed:

*   [Node.js](https://nodejs.org/) (v18+ recommended)
*   [PostgreSQL](https://www.postgresql.org/)
*   [pnpm](https://pnpm.io/) (v10+ recommended)

## Installation

### 1. Server Setup

Navigate to the `server` directory and install dependencies:

```bash
cd server
pnpm install
```

#### Environment Configuration
Create a `.env` file in the `server` directory by copying `sample.env`:

```bash
cp sample.env .env
```
Update the `.env` file with your PostgreSQL database credentials:

```env
# server/.env
NODE_ENV='development'
PORT=8000
client_origins='http://localhost:3000'

# Database Configuration
DB_NAME='mydb'   # Ensure this database exists in Postgres
DB_USER='your_postgres_user'
DB_PASSWORD='your_postgres_password'
DB_HOST='localhost'
DB_DIALECT='postgres'
DB_PORT=5432

SECURITY_KEY='your_secret_key'
```

#### Database Setup
Create the database specified in `DB_NAME` (default `mydb`) in PostgreSQL:

```bash
createdb mydb
```
*Note: The application will automatically create the necessary tables using Sequelize sync on the first run.*

### 2. Client Setup

Navigate to the `client` directory and install dependencies:

```bash
cd ../client
pnpm install
```

#### Environment Configuration
Create a `.env` file in the `client` directory by copying `sample.env`:

```bash
cp sample.env .env
```
Update the configuration if needed (e.g., for Google Auth):

```env
# client/.env
NEXTAUTH_URL='http://localhost:3000'
NEXTAUTH_SECRET='your_nextauth_secret'
GOOGLE_CLIENT_ID='your_google_client_id'
GOOGLE_CLIENT_SECRET='your_google_client_secret'
```

## Running the Application

To run both the backend and frontend concurrently, navigate to the `server` directory and run:

```bash
cd ../server # if not already there
pnpm run dev:all
```

This will start:
*   **Server** on [http://localhost:8000](http://localhost:8000)
*   **Client** on [http://localhost:3000](http://localhost:3000)

## Admin Access

On the first run, the system initializes a default Super Admin user if one does not exist:
*   **Email:** `admin@gmail.com`
*   **Password:** `admin` (You should change this immediately after logging in)