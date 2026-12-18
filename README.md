# Shanto Karmoker Portfolio API

A RESTful backend API for managing personal portfolio content, blogs, comments, contact messages, and administrative operations.

Built with **Node.js, Express 5, TypeScript, PostgreSQL, and Better Auth**.

## Live Links

- **Production API:** https://shantokarmoker8-server.vercel.app
- **API Documentation (Swagger):** https://shantokarmoker8-server.vercel.app/api-docs/
- **GitHub Repository:** https://github.com/shantokarmoker8/shantokarmoker8_server

## Features

- **Projects Management:** Create, retrieve, update, and delete portfolio projects.
- **Blogs Management:** Manage blog posts and retrieve published blogs.
- **Comments Management:** Submit, moderate, update, and delete comments.
- **Contact Management:** Receive and manage contact messages.
- **Skills Management:** Manage technical skills.
- **Experience Management:** Manage professional experiences.
- **Education Management:** Manage educational records.
- **Admin Dashboard:** Retrieve portfolio management statistics.
- **Authentication:** Email and password authentication using Better Auth.
- **Input Validation:** Request validation using Zod.
- **Security:** Helmet security headers, CORS configuration, and rate limiting.
- **API Documentation:** Interactive Swagger UI documentation.

## Tech Stack

| Technology         | Purpose                       |
| ------------------ | ----------------------------- |
| Node.js            | JavaScript runtime            |
| Express 5          | Backend framework             |
| TypeScript         | Type safety                   |
| PostgreSQL         | Relational database           |
| Neon               | Serverless PostgreSQL         |
| Better Auth        | Authentication                |
| Zod                | Schema validation             |
| pg                 | PostgreSQL client             |
| Swagger UI Express | API documentation             |
| Helmet             | HTTP security headers         |
| CORS               | Cross-origin resource sharing |
| express-rate-limit | API rate limiting             |

## Project Structure

```text
shantokarmoker8_server/
├── public/
│   └── swagger-ui/
├── src/
│   ├── config/
│   │   ├── db.ts
│   │   └── env.ts
│   ├── database/
│   │   ├── migrations/
│   │   └── migrate.ts
│   ├── docs/
│   │   └── swagger.ts
│   ├── middlewares/
│   │   ├── auth.middleware.ts
│   │   ├── auth-rate-limit.middleware.ts
│   │   ├── error.middleware.ts
│   │   ├── not-found.middleware.ts
│   │   └── rate-limit.middleware.ts
│   ├── modules/
│   │   ├── blogs/
│   │   ├── comments/
│   │   ├── contacts/
│   │   ├── dashboard/
│   │   ├── education/
│   │   ├── experiences/
│   │   ├── projects/
│   │   └── skills/
│   ├── app.ts
│   ├── auth.ts
│   └── server.ts
├── .env.example
├── .gitignore
├── package.json
├── package-lock.json
└── tsconfig.json
```

## Getting Started

### Prerequisites

- Node.js
- npm
- PostgreSQL database (Neon recommended)

### 1. Clone the Repository

```bash
git clone https://github.com/shantokarmoker8/shantokarmoker8_server.git

cd shantokarmoker8_server
```

### 2. Install Dependencies

```bash
npm install
```

### 3. Configure Environment Variables

Create a `.env` file in the project root.

```env
PORT=4000
NODE_ENV=development

DATABASE_URL=your_neon_database_connection_string

BETTER_AUTH_SECRET=your_better_auth_secret
BETTER_AUTH_URL=http://localhost:4000

FRONTEND_URL=http://localhost:3000
```

Replace the placeholder values with your own configuration.

**Important:** Never commit `.env` files or expose database credentials and authentication secrets.

### 4. Run Database Migrations

```bash
npm run migrate
```

### 5. Start Development Server

```bash
npm run dev
```

The development server will run at:

```text
http://localhost:4000
```

### 6. Build for Production

```bash
npm run build
```

### 7. Start Production Server

```bash
npm start
```

## API Documentation

Interactive API documentation is available through Swagger UI.

**Production Documentation:**

https://shantokarmoker8-server.vercel.app/api-docs/

You can explore endpoints, inspect request schemas, authorize requests, and execute API calls directly from Swagger UI.

## API Endpoints

Base URL:

```text
https://shantokarmoker8-server.vercel.app
```

### Projects

| Method | Endpoint               | Description            | Access |
| ------ | ---------------------- | ---------------------- | ------ |
| GET    | `/api/v1/projects`     | Get published projects | Public |
| POST   | `/api/v1/projects`     | Create a project       | Admin  |
| GET    | `/api/v1/projects/:id` | Get project by ID      | Public |
| PATCH  | `/api/v1/projects/:id` | Update a project       | Admin  |
| DELETE | `/api/v1/projects/:id` | Delete a project       | Admin  |

### Blogs

| Method | Endpoint              | Description         | Access |
| ------ | --------------------- | ------------------- | ------ |
| GET    | `/api/v1/blogs`       | Get published blogs | Public |
| POST   | `/api/v1/blogs`       | Create a blog       | Admin  |
| GET    | `/api/v1/blogs/:slug` | Get blog by slug    | Public |
| PATCH  | `/api/v1/blogs/:id`   | Update a blog       | Admin  |
| DELETE | `/api/v1/blogs/:id`   | Delete a blog       | Admin  |

### Comments

| Method | Endpoint                              | Description           | Access        |
| ------ | ------------------------------------- | --------------------- | ------------- |
| GET    | `/api/v1/comments/blog/:blogId`       | Get approved comments | Public        |
| POST   | `/api/v1/comments`                    | Submit a comment      | Public        |
| PATCH  | `/api/v1/comments/:id`                | Update own comment    | Authenticated |
| DELETE | `/api/v1/comments/:id`                | Delete own comment    | Authenticated |
| GET    | `/api/v1/comments/admin/all`          | Get all comments      | Admin         |
| PATCH  | `/api/v1/comments/admin/:id/moderate` | Moderate a comment    | Admin         |
| DELETE | `/api/v1/comments/admin/:id`          | Delete any comment    | Admin         |

### Contacts

| Method | Endpoint                      | Description            | Access |
| ------ | ----------------------------- | ---------------------- | ------ |
| POST   | `/api/v1/contacts`            | Send a contact message | Public |
| GET    | `/api/v1/contacts`            | Get all messages       | Admin  |
| GET    | `/api/v1/contacts/:id`        | Get a message          | Admin  |
| DELETE | `/api/v1/contacts/:id`        | Delete a message       | Admin  |
| PATCH  | `/api/v1/contacts/:id/status` | Update message status  | Admin  |

### Skills

| Method | Endpoint             | Description    | Access |
| ------ | -------------------- | -------------- | ------ |
| GET    | `/api/v1/skills`     | Get all skills | Public |
| POST   | `/api/v1/skills`     | Create a skill | Admin  |
| PATCH  | `/api/v1/skills/:id` | Update a skill | Admin  |
| DELETE | `/api/v1/skills/:id` | Delete a skill | Admin  |

### Experiences

| Method | Endpoint                  | Description          | Access |
| ------ | ------------------------- | -------------------- | ------ |
| GET    | `/api/v1/experiences`     | Get all experiences  | Public |
| POST   | `/api/v1/experiences`     | Create an experience | Admin  |
| PATCH  | `/api/v1/experiences/:id` | Update an experience | Admin  |
| DELETE | `/api/v1/experiences/:id` | Delete an experience | Admin  |

### Education

| Method | Endpoint                | Description                | Access |
| ------ | ----------------------- | -------------------------- | ------ |
| GET    | `/api/v1/education`     | Get all education records  | Public |
| POST   | `/api/v1/education`     | Create an education record | Admin  |
| PATCH  | `/api/v1/education/:id` | Update an education record | Admin  |
| DELETE | `/api/v1/education/:id` | Delete an education record | Admin  |

### Dashboard

| Method | Endpoint                  | Description              | Access |
| ------ | ------------------------- | ------------------------ | ------ |
| GET    | `/api/v1/dashboard/stats` | Get dashboard statistics | Admin  |

### Authentication

| Method | Endpoint                  | Description                     |
| ------ | ------------------------- | ------------------------------- |
| POST   | `/api/auth/sign-in/email` | Sign in with email and password |
| POST   | `/api/auth/sign-out`      | Sign out                        |

For complete request and response schemas, refer to the Swagger documentation.

## API Response Format

The API uses a consistent JSON response structure.

Example:

```json
{
  "success": true,
  "message": "Projects retrieved successfully",
  "data": []
}
```

## Database Migrations

Database migration files are maintained in:

```text
src/database/migrations/
```

Available migrations:

- `001_create_projects.sql`
- `002_create_blogs.sql`
- `003_create_comments.sql`
- `004_create_contacts.sql`
- `005_create_skills.sql`
- `006_create_experiences.sql`
- `007_create_education.sql`

Run migrations using:

```bash
npm run migrate
```

## Deployment

The backend is deployed on **Vercel** and uses **Neon PostgreSQL** as its database.

Production URL:

https://shantokarmoker8-server.vercel.app

Swagger Documentation:

https://shantokarmoker8-server.vercel.app/api-docs/

Configure the required environment variables in the Vercel project settings before deployment.

## Author

**Shanto Karmoker**

- GitHub: [@shantokarmoker8](https://github.com/shantokarmoker8)
- LinkedIn: [shantokarmoker8](https://www.linkedin.com/in/shantokarmoker8/)

---

If you find this project useful, consider giving it a ⭐ on GitHub.
