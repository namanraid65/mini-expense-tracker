# Mini Expense Tracker - MERN Stack

A full-stack expense tracking app built with MongoDB, Express, React, and Node.js. It lets users add, edit, delete, search, filter, and analyze income/expense transactions with a responsive dashboard and light/dark theme support.

## Screenshots

| Dashboard - Dark | Dashboard - Light |
| --- | --- |
| ![Dashboard Dark](./screenshoot/task2%28dark%20dashboard%29.jpeg) | ![Dashboard Light](./screenshoot/task2%28light%20dashboard%29.jpeg) |

| Transactions | Category Filtering |
| --- | --- |
| ![Transactions](./screenshoot/task2%28dark%20transaction%29.jpeg) | ![Filtering](./screenshoot/task2%28light%20filter%29.jpeg) |

| Add Transaction - Dark | Add Transaction - Light |
| --- | --- |
| ![Add Form Dark](./screenshoot/task2%28dark%20add%29.png) | ![Add Form Light](./screenshoot/task2%28light%20add%29.png) |

## Features Completed

- Dashboard summary cards for current balance, total income, and total expense.
- Expense and income category charts using Recharts.
- Complete CRUD operations for transactions.
- Search transactions by title or description.
- Filter transactions by type and category.
- Server-side pagination for transaction lists.
- Add/edit transaction modal with validation-friendly fields.
- Responsive UI for desktop and smaller screens.
- Light and dark theme toggle with local storage persistence.
- Warning state when expenses are greater than income.
- Backend error middleware for consistent API error responses.
- Seed script with sample transaction data.

## Tech Stack

**Frontend**

- React with Vite
- React Router DOM
- Axios
- Recharts
- Lucide React
- React Hot Toast

**Backend**

- Node.js
- Express.js
- MongoDB
- Mongoose
- Cors
- Dotenv

## Project Structure

```text
mini-expense-tracker/
|-- client/
|   |-- src/
|   |   |-- api/
|   |   |-- components/
|   |   |-- App.jsx
|   |   |-- index.css
|   |   `-- main.jsx
|   |-- .env.example
|   |-- package.json
|   `-- vite.config.js
|-- server/
|   |-- config/
|   |-- controllers/
|   |-- middleware/
|   |-- models/
|   |-- routes/
|   |-- .env.example
|   |-- package.json
|   |-- seed.js
|   `-- server.js
|-- screenshoot/
|-- .gitignore
`-- README.md
```

## Setup Steps

### Run Both Apps Together

From the project root, install the root helper once:

```bash
npm install
```

Then start the backend and frontend with one command:

```bash
npm run dev
```

### 1. Clone the Repository

```bash
git clone <your-github-repo-url>
cd mini-expense-tracker
```

### 2. Install Server Dependencies

```bash
cd server
npm install
```

Create a `server/.env` file using `server/.env.example` as reference.

```bash
PORT=5002
MONGO_URI=your_mongodb_atlas_connection_string
```

Start the backend:

```bash
npm run dev
```

The server runs on:

```text
http://localhost:5002
```

### 3. Install Client Dependencies

Open a second terminal:

```bash
cd client
npm install
```

Create a `client/.env` file using `client/.env.example` as reference.

```bash
VITE_API_URL=http://localhost:5002/api/transactions
```

Start the frontend:

```bash
npm run dev
```

The client runs on the URL shown by Vite, usually:

```text
http://localhost:5173
```

### 4. Seed Sample Data

From the `server` folder, run:

```bash
npm run seed
```

This inserts sample income and expense records for quickly testing charts, filters, pagination, and dashboard totals.

## Environment Variables

### Server

| Variable | Example | Description |
| --- | --- | --- |
| `PORT` | `5002` | Port used by the Express server. |
| `MONGO_URI` | `mongodb+srv://...` | MongoDB Atlas or local MongoDB connection string. |

### Client

| Variable | Example | Description |
| --- | --- | --- |
| `VITE_API_URL` | `http://localhost:5002/api/transactions` | Base URL used by the React app for transaction API calls. |

## API Endpoints

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/transactions` | Get transactions with pagination, search, and filters. |
| `POST` | `/api/transactions` | Create a new transaction. |
| `GET` | `/api/transactions/:id` | Get a single transaction. |
| `PUT` | `/api/transactions/:id` | Update a transaction. |
| `DELETE` | `/api/transactions/:id` | Delete a transaction. |
| `GET` | `/api/transactions/summary/stats` | Get summary totals and chart data. |

Supported query parameters for `GET /api/transactions`:

- `page`
- `limit`
- `search`
- `type`
- `category`

## Database Schema

The app stores transactions in MongoDB using a Mongoose model.

| Field | Type | Required | Notes |
| --- | --- | --- | --- |
| `title` | String | Yes | Transaction title. |
| `amount` | Number | Yes | Must be greater than 0. |
| `type` | String | Yes | Either `income` or `expense`. |
| `category` | String | Yes | Category selected from the app. |
| `description` | String | No | Optional transaction details. |
| `date` | Date | Yes | Transaction date. |
| `createdAt` | Date | Auto | Added by Mongoose timestamps. |
| `updatedAt` | Date | Auto | Added by Mongoose timestamps. |

## How AI Was Used

AI assistance was used during development to improve speed, structure, and polish while keeping the final implementation project-specific. The main uses were:

- Planning the MERN folder structure and separating frontend/backend responsibilities.
- Drafting and refining reusable React components such as dashboard cards, filter controls, transaction items, and form UI.
- Improving Express route/controller organization and API response consistency.
- Creating sample seed data for realistic dashboard testing.
- Refining responsive CSS, theme variables, and light/dark mode behavior.
- Preparing this README with setup steps, environment variables, completed features, and usage notes.

All generated suggestions were reviewed, adjusted, and integrated manually to match the project requirements.

## Notes

- Real `.env` files are ignored by Git for security.
- Use `.env.example` files to understand which variables are required.
- `node_modules` should not be committed; install dependencies with `npm install`.
