# VibeCheck

VibeCheck is a student-teacher classroom feedback platform designed to help teachers better understand their students' classroom experiences.
The application allows students to log in, select a class, and submit feedback about their lessons, engagement, and overall classroom experience. Students can also leave optional anonymous comments. Teachers can log in to a separate dashboard to review classroom ratings and feedback and filter responses by class

## How it works

The React app in `client/` sends requests to the Express API in the repository root. The API controllers handle requests, the models query PostgreSQL, and the routes connect API URLs to their controllers.

When a user signs in, the app uses the account role returned by the API to show the matching dashboard:

- **Students** can submit, edit, and delete their own class ratings.
- **Teachers** can view and filter classroom feedback.

## Setup Instructions

1. Clone the repository

git clone YOUR_GITHUB_REPOSITORY_URL
cd VibeCheck

2. Install backend dependencies

npm install

3. Configure environment variables

Create a .env file in the main project folder.

Add Neon PostgreSQL connection string and port:

DATABASE_URL=YOUR_NEON_DATABASE_CONNECTION_STRING
PORT=3000


4. Start the backend

run: node server.js

The backend should run on:

http://localhost:3000

5. Install frontend dependencies

Open another terminal and navigate to the client folder:

cd client
npm install

6. Start the frontend

npm run dev

Open the local URL provided by Vite, usually:

http://localhost:5173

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

## Technologies Used

Frontend

1. React.js

2. JavaScript

3. HTML

4. CSS

5. Vite

React.js was used to build the user interface. It allows the application to be divided into reusable components and pages, including the login page, student dashboard, teacher dashboard, and rating selector.

Backend

1. Node.js

2. Express.js

3. JavaScript

Node.js and Express.js were used to create the backend API. The backend handles authentication, classroom information, student ratings, feedback, and communication with the database.

Database

1. Neon Database

PostgreSQL stores user accounts, login sessions, classroom information, and student ratings. Neon provides the hosted PostgreSQL database used by the application.

An External API we used was Advice Slip API

VibeCheck uses the Advice Slip API to retrieve a daily advice message that is displayed on the dashboard.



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

## Deployed Application
Live Application URL: https://vibecheck-1-xen9.onrender.com/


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


## Design choice
I chose React.js for the frontend since its easier to organize the application and manage information that changes as users interact with the website.

For the backend, I chose node.js with Express.js because it provides a direct way to create API routes and handle request from the frontend. I organized the backend into routes, controllers, models, and middleware to separate responsibilities and make the code easier to maintain.

PostgreSQL was selected as the database because the application needs to store information about users, classes, sessions, and rating. Using separate table allows the application to connect students with their submitted classroom feedback.

## Challenges
One of the main challenges was connecting the React frontend to the express backend and making sure info was stored and retireved from the Neon databse

I worked through this challenge by organizing the backend into separate files to spot the issue.

## Learning Outcome
through this project, I gained a better understanding of how frontend and backend applications communicate with each other. 

I learned a lot through creating API routes using express and connecting my application to Neon.

## Future Work
If I had more time I would have expanded VibeCheck into a complete weekly classroom check in system.

Some improvements I would consider is

1. Allowing students to submit a new check in each week

2. Showing teachers weekly rating trends and classroom engagement changes

3. Adding charts to help teacher understand studnet feed back

4. Allowing teachers to respond to classroom feedback.


