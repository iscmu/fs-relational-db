# Relational Database – Blog API

A RESTful backend for a blog application built with Node.js, Express, and PostgreSQL. The application uses Sequelize ORM to manage relational data, model associations, database migrations, and CRUD operations.

## Tech Stack

| Technology | Purpose |
|---|---|
| **Node.js** | JavaScript runtime |
| **Express 5** | REST API and HTTP request handling |
| **PostgreSQL** | Relational database |
| **Sequelize** | ORM, database queries, model associations |
| **Umzug** | Database migration management |
| **JWT (jsonwebtoken)** | Authentication and token-based authorization |
| **dotenv** | Environment variable configuration |
| **Axios** | HTTP requests |
| **Node.js Test Runner** | Automated backend testing |

## Application Specifications

### 1. Blog Management

Provides CRUD operations for blog posts.

- Retrieve all blog posts, ordered by the number of likes.
- Search blog posts by title or author.
- Retrieve an individual blog post by ID.
- Create new blog posts associated with an authenticated user.
- Update the number of likes.
- Delete existing blog posts.

Each blog post contains:
- Author
- Title
- URL
- Number of likes
- Publication year
- Creation and update timestamps

### 2. User Management

Provides user creation and retrieval functionality.

- Create new users with unique usernames.
- Retrieve all users alongside their associated blog posts.
- Retrieve individual users by ID.
- Update user information.
- Validate usernames and enforce uniqueness at the database level.

### 3. Authentication and Authorization

Implements token-based authentication using JSON Web Tokens.

- Authenticate users and issue JWT access tokens.
- Associate active sessions with users in the database.
- Verify authorization tokens through Express middleware.
- Protect endpoints that require authentication.
- Invalidate sessions through logout functionality.

### 4. Reading Lists

Implements a many-to-many relationship between users and blog posts through a dedicated junction table.

- Add blog posts to a user's reading list.
- Mark reading list entries as read or unread.
- Retrieve reading lists filtered by reading status.
- Enforce unique user–blog associations.
- Restrict reading list modifications to the associated user.

### 5. Author Statistics

Provides aggregated statistics for blog authors.

- Calculate the number of blog posts per author.
- Calculate the total number of likes per author.
- Group results by author.
- Order authors by their total number of likes.

## Database Design

The application uses a relational database with four primary models:

| Model | Description |
|---|---|
| **User** | Stores user information and account details. |
| **Blog** | Stores blog posts and their metadata. |
| **ReadingList** | Junction table connecting users and blog posts, including read status. |
| **Session** | Stores active authentication sessions. |

### Entity Relationships

- **User → Blog:** One-to-many. A user can create multiple blog posts.
- **User ↔ Blog:** Many-to-many through ReadingList. Users can maintain reading lists containing multiple blog posts.
- **User → Session:** One-to-many. A user can have multiple authentication sessions.

The database schema is managed through version-controlled migrations using Umzug.

## Project Structure

```text
.
├── controllers/       # REST API route handlers
├── migrations/        # Database schema migrations
├── models/            # Sequelize models and associations
├── requests/          # API request examples
├── tests/             # Automated tests
├── util/              # Database, configuration and middleware
├── workflows/         # Application workflows
├── cli.js             # Command-line utilities
├── commands.sql       # SQL examples
├── index.js            # Application entry point
└── package.json
```

## API Endpoints

| Method | Endpoint | Description |
|---|---|---|
| GET | `/api/blogs` | Retrieve all blogs |
| GET | `/api/blogs?search=` | Search blogs by title or author |
| GET | `/api/blogs/:id` | Retrieve a blog |
| POST | `/api/blogs` | Create a blog |
| PUT | `/api/blogs/:id` | Update blog likes |
| DELETE | `/api/blogs/:id` | Delete a blog |
| GET | `/api/users` | Retrieve all users |
| POST | `/api/users` | Create a user |
| GET | `/api/users/:id` | Retrieve a user and reading list |
| PUT | `/api/users/:username` | Update user information |
| POST | `/api/login` | Authenticate a user |
| DELETE | `/api/logout` | Invalidate an authentication session |
| POST | `/api/readinglists` | Add a blog to a reading list |
| PUT | `/api/readinglists/:id` | Update reading status |
| GET | `/api/authors` | Retrieve author statistics |
| POST | `/api/reset` | Reset application database |

## Getting Started

### Prerequisites

- Node.js
- PostgreSQL
- npm

### Installation

Clone the repository and install dependencies:

```bash
git clone https://github.com/iscmu/fs-relational-db.git
cd fs-relational-db
npm install
```

### Environment Variables

Create a `.env` file in the project root:

```env
DATABASE_URL=postgres://username:password@localhost:5432/database
TEST_DATABASE_URL=postgres://username:password@localhost:5432/test_database
SECRET=your_jwt_secret
PORT=3001
```

Replace the database credentials and connection strings with your PostgreSQL configuration.

### Running the Application

```bash
npm start
```

The application connects to PostgreSQL, executes pending database migrations, and starts the Express server on port `3001` by default.

### Running Tests

```bash
npm test
```

The test command runs the automated test suite sequentially against the configured test database.

## Database Migrations

Database schema changes are managed through Umzug and Sequelize.

On application startup:

1. Establish a connection to PostgreSQL.
2. Initialize the migration manager.
3. Identify migrations that have not yet been executed.
4. Apply pending migrations.
5. Start the Express server once database initialization succeeds.

This ensures that the database schema is maintained independently of application model initialization.
