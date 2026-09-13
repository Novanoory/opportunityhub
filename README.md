# OpportunityHub

A full-stack student career platform for discovering opportunities and managing applications.

OpportunityHub helps students discover **internships, jobs, scholarships, courses, certifications, and hackathons** in one place. Students can save opportunities and track their applications, while administrators can manage the opportunity catalogue.

## Features

### Student Features

* Browse opportunities from a MongoDB-backed API
* Search and filter opportunities by category and other relevant fields
* View detailed opportunity information
* Register and log in securely
* Cookie-based JWT authentication
* Protected student dashboard
* Bookmark opportunities
* Track applications
* Update application status:

  * Applied
  * Interview
  * Rejected
  * Accepted

### Admin Features

* Protected admin dashboard
* Create opportunities
* Edit opportunities
* Delete opportunities
* Manage the opportunity catalogue
* Role-based access control (`student` / `admin`)

## Tech Stack

**Frontend**

* Next.js 16
* React 19
* JavaScript / JSX
* Tailwind CSS v4
* Next.js App Router

**Backend**

* Next.js Route Handlers
* Node.js
* MongoDB Atlas
* Mongoose
* JWT authentication
* HTTP-only cookies
* bcryptjs

## Architecture

```text
Next.js App Router
        │
        ├── UI / Pages
        │
        ├── Route Handlers
        │
        ├── Authentication
        │      └── JWT + HTTP-only Cookie
        │
        └── Mongoose
               │
               ▼
        MongoDB Atlas
```

## Project Structure

```text
app/
├── api/
│   ├── auth/
│   ├── opportunities/
│   ├── bookmarks/
│   └── applications/
├── admin/
├── dashboard/
├── login/
├── register/
├── opportunities/
└── page.js

components/
├── AuthForm.js
├── AdminClient.js
├── DashboardClient.js
├── Navbar.js
├── OpportunityCard.js
└── ...

lib/
├── auth.js
├── mongodb.js
└── validation.js

models/
├── User.js
├── Opportunity.js
├── Bookmark.js
└── Application.js
```

## Authentication & Authorization

OpportunityHub uses JWT-based authentication with **HTTP-only cookies**.

Authentication includes:

* User registration
* User login
* User logout
* Current-user authentication
* Protected routes
* Role-based access control
* Admin-only opportunity management
* Ownership checks for bookmarks and applications

New registrations are assigned:

```text
role: "student"
```

Trusted administrator accounts can be promoted to:

```text
role: "admin"
```

directly in MongoDB.

## API Endpoints

| Area          | Method | Endpoint                        | Purpose                 |
| ------------- | ------ | ------------------------------- | ----------------------- |
| Auth          | POST   | `/api/auth/register`            | Register a user         |
| Auth          | POST   | `/api/auth/login`               | Log in                  |
| Auth          | POST   | `/api/auth/logout`              | Log out                 |
| Auth          | GET    | `/api/auth/me`                  | Get current user        |
| Opportunities | GET    | `/api/opportunities`            | Get opportunities       |
| Opportunities | POST   | `/api/opportunities`            | Create opportunity      |
| Opportunities | GET    | `/api/opportunities/:id`        | Get opportunity         |
| Opportunities | PUT    | `/api/opportunities/:id`        | Update opportunity      |
| Opportunities | DELETE | `/api/opportunities/:id`        | Delete opportunity      |
| Bookmarks     | GET    | `/api/bookmarks`                | Get user's bookmarks    |
| Bookmarks     | POST   | `/api/bookmarks/:opportunityId` | Add bookmark            |
| Bookmarks     | DELETE | `/api/bookmarks/:opportunityId` | Remove bookmark         |
| Applications  | GET    | `/api/applications`             | Get user's applications |
| Applications  | POST   | `/api/applications`             | Create application      |
| Applications  | PUT    | `/api/applications/:id`         | Update application      |
| Applications  | DELETE | `/api/applications/:id`         | Delete application      |

### Authorization

Opportunity creation, updating, and deletion require an authenticated user with:

```text
role: "admin"
```

Bookmark and application operations require authentication and use the authenticated user's identity rather than trusting a client-provided user ID.

## Getting Started

### 1. Clone the repository

```bash
git clone https://github.com/Novanoory/opportunityhub.git
cd my-next-app
```

### 2. Install dependencies

```bash
npm install
```

### 3. Configure environment variables

Create a `.env.local` file in the project root:

```env
MONGODB_URI=
JWT_SECRET=
```

Add:

* Your MongoDB Atlas connection string
* A long, random JWT secret

Never commit `.env.local` or expose its values publicly.

### 4. Start the development server

```bash
npm run dev
```

Open:

```text
http://localhost:3000
```

## MongoDB Atlas Setup

OpportunityHub uses MongoDB Atlas as its database.

You need to:

1. Create a MongoDB Atlas project.
2. Create a free MongoDB deployment.
3. Create a database user.
4. Add your development IP address to the IP Access List.
5. Copy the MongoDB Driver connection string.
6. Add the connection string to `MONGODB_URI`.

The application automatically creates the required collections as data is added.

## Available Pages

```text
/                         Home
/opportunities             Opportunity listing
/opportunities/:id         Opportunity details
/register                  Registration
/login                     Login
/dashboard                Student dashboard
/dashboard/bookmarks      Saved opportunities
/dashboard/applications   Application tracker
/admin                    Admin dashboard
```

## Validation

Run ESLint:

```bash
npm run lint
```

Build the application:

```bash
npm run build
```

> Note: On the development machine used for this project, the production build may encounter a Windows `spawn EPERM` environment issue during Next.js page-data collection. The application itself runs successfully in development and the lint check passes.

## Security Notes

* Passwords are hashed with `bcryptjs`
* JWTs are stored in HTTP-only cookies
* JWT secrets and MongoDB credentials are kept in environment variables
* Passwords are never returned by the API
* Admin endpoints use role-based authorization
* Bookmark and application operations enforce ownership
* `.env.local` is excluded from Git

## Future Improvements

Potential future enhancements include:

* Opportunity expiration handling
* Email notifications
* Pagination
* Advanced search
* Resume uploads
* Application reminders
* Analytics dashboard
* Deployment with production environment variables

## Author

**Noor Ul Ain**

BS Software Engineering Student
Backend-focused developer

## License

This project is created for learning, portfolio, and educational purposes.
