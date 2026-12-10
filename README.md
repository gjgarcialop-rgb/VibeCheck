# VibeCheck

VibeCheck is a classroom feedback app with separate student and teacher experiences. Students can rate classes and manage their own submissions. Teachers can review submitted feedback.

## How it works

The React app in `client/` sends requests to the Express API in the repository root. The API controllers handle requests, the models query PostgreSQL, and the routes connect API URLs to their controllers.

When a user signs in, the app uses the account role returned by the API to show the matching dashboard:

- **Students** can submit, edit, and delete their own class ratings.
- **Teachers** can view and filter classroom feedback.

## Project layout

```text
client/
  src/
    components/       Reusable interface elements, such as the rating selector
    pages/            Login, student dashboard, and teacher dashboard
    App.jsx           Holds the signed-in user and selects the dashboard
    App.css           Styles the login and dashboard pages
config/               PostgreSQL connection setup
controllers/          Handles API requests and validation
middlewares/          Checks login sessions and teacher permissions
models/               Runs database queries
routes/               Maps API URLs to controller functions
server.js             Configures and starts the Express API
```

## Requirements

- Node.js and npm
- PostgreSQL
- A PostgreSQL database with the tables used by the models: `users`, `sessions`, `classes`, and `ratings`

The repository does not include a database schema or migration script, so create the required tables in PostgreSQL before using database-backed features.

## Configure the database

Create a `.env` file in the repository root and set your PostgreSQL connection string:

```env
DATABASE_URL=postgresql://USERNAME:PASSWORD@localhost:5432/DATABASE_NAME
PORT=3000
```

Replace the example values with your local database details. Keep real credentials private and do not commit them.

## Install and run

Install and start the API from the repository root:

```sh
npm install
node server.js
```

In a second terminal, install and start the React app:

```sh
cd client
npm install
npm run dev
```

Open the frontend URL printed by Vite, usually `http://localhost:5173`. The API listens on port `3000` by default; `http://localhost:3000/` displays a simple API status message.

The root project and `client/` are separate npm projects, so install dependencies in both locations.

## API routes

| Method | Route | Purpose |
| --- | --- | --- |
| `POST` | `/api/auth/register` | Create a student or teacher account |
| `POST` | `/api/auth/login` | Sign in and receive a session token |
| `POST` | `/api/auth/logout` | End the authenticated session |
| `GET` | `/api/classes` | Get classes for the rating form and filters |
| `GET` | `/api/ratings` | Get classroom ratings (requires sign-in) |
| `POST` | `/api/ratings` | Submit a rating (requires sign-in) |
| `PUT` | `/api/ratings/:id` | Edit an owned rating (requires sign-in) |
| `DELETE` | `/api/ratings/:id` | Delete an owned rating (requires sign-in) |
| `GET` | `/api/advice` | Get a daily advice message |
| `GET` | `/api/teacher/ratings` | Get ratings for the teacher dashboard (teacher account required) |

## Client checks

Run these commands from `client/`:

```sh
npm run lint
npm run build
```


# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.