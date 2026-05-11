# AutoMarket

A full-stack marketplace application for buying and selling items.

## Project Structure

```
automarket2/
├── backend/              # Node.js + Express + Prisma API
│   ├── src/
│   │   ├── controllers/  # Route handlers
│   │   ├── middleware/   # Express middleware
│   │   ├── routes/       # API routes
│   │   └── uploads/      # User uploaded files
│   ├── prisma/           # Database schema and migrations
│   └── package.json
├── frontend/             # React + Vite + TailwindCSS
│   ├── src/
│   │   ├── components/   # React components
│   │   ├── pages/        # Page components
│   │   ├── api/          # API client
│   │   └── context/      # React context
│   └── package.json
└── automarket.sql        # Database schema
```

## Setup Instructions

### Prerequisites

- Node.js 16+
- npm or yarn
- MySQL database

### Backend Setup

1. Navigate to backend directory:
   ```bash
   cd backend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Create `.env` file from template:
   ```bash
   cp .env.example .env
   ```

4. Update `.env` with your database credentials and settings

5. Run Prisma migrations:
   ```bash
   npm run prisma:migrate
   ```

6. Start development server:
   ```bash
   npm run dev
   ```

### Frontend Setup

1. Navigate to frontend directory:
   ```bash
   cd frontend
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Start development server:
   ```bash
   npm run dev
   ```

## Available Scripts

### Backend

- `npm run dev` - Start development server with hot reload
- `npm run start` - Start production server
- `npm run prisma:generate` - Generate Prisma client
- `npm run prisma:migrate` - Run database migrations
- `npm run prisma:studio` - Open Prisma Studio (database GUI)

### Frontend

- `npm run dev` - Start Vite development server
- `npm run build` - Build for production
- `npm run preview` - Preview production build

## Environment Variables

### Backend (.env)

See [.env.example](./backend/.env.example) for all required variables:

- `DATABASE_URL` - MySQL connection string
- `JWT_SECRET` - Secret key for JWT tokens
- `JWT_EXPIRES_IN` - JWT expiration time
- `PORT` - Server port
- `NODE_ENV` - Environment (development/production)
- `MAX_FILE_SIZE` - Maximum upload file size
- `ADMIN_EMAILS` - Admin email addresses

## Database

The database uses Prisma ORM with MySQL. Schema is located at `backend/prisma/schema.prisma`.

To update the database schema:

1. Modify `backend/prisma/schema.prisma`
2. Run: `npm run prisma:migrate`
3. Name the migration descriptively

## API Documentation

API endpoints are organized by feature:

- `/api/auth` - Authentication (login, register)
- `/api/users` - User management
- `/api/listings` - Listings/items
- `/api/messages` - Messaging
- `/api/admin` - Admin functions

## Security

⚠️ **Important**: Never commit `.env` files or sensitive information.

See [SECURITY.md](./.github/SECURITY.md) for security guidelines.

## License

Proprietary - All rights reserved.
