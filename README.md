# 💸 Mini Expense Tracker — MERN Stack

A professional-grade, full-stack financial tracking application built using the **MERN** stack (MongoDB, Express, React, Node.js). This project is specifically designed and optimized as an internship submission, demonstrating industry-standard best practices in folder structure, RESTful API design, database schema validations, client-side routing, data visualization, responsive styles, and clean theming controls.

---

## 📷 Screenshots / Preview

| 📊 Dashboard (Dark Mode) | 📊 Dashboard (Light Mode) |
| --- | --- |
| ![Dashboard Dark](./screenshoot/task2%28dark%20dashboard%29.jpeg) | ![Dashboard Light](./screenshoot/task2%28light%20dashboard%29.jpeg) |

| 💸 Transactions List | 🔍 Dynamic Category Filtering |
| --- | --- |
| ![Transactions](./screenshoot/task2%28dark%20transaction%29.jpeg) | ![Filtering](./screenshoot/task2%28light%20filter%29.jpeg) |

| 📝 Add Modal (Dark Mode) | 📝 Add Modal (Light Mode) |
| --- | --- |
| ![Add Form Dark](./screenshoot/task2%28dark%20add%29.png) | ![Add Form Light](./screenshoot/task2%28light%20add%29.png) |

---

## 📑 Table of Contents
1. [Core Features](#-core-features)
2. [Tech Stack & Libraries](#-tech-stack--libraries)
3. [System Architecture](#-system-architecture)
4. [Database Schema](#-database-schema)
5. [Prerequisites & Installation](#-prerequisites--installation)
6. [Database Seeding](#-database-seeding)
7. [API Documentation](#-api-documentation)
8. [Design System & CSS Variables](#-design-system--css-variables)
9. [Development Details & Best Practices](#-development-details--best-practices)

---

## 🚀 Core Features

### 1. Financial Analytics & Visualizations
- **Running Summary Totals:** Live updates of **Current Balance**, **Total Income**, and **Total Expense**, formatted dynamically according to Indian Rupees (₹) standards.
- **Double Pie Charts:** Displays two separate, high-contrast pie charts (using `recharts`) on the dashboard:
  - **Expenses by Category:** Colors representing alerts (reds/oranges) indicating category-wise spend.
  - **Income by Category:** Colors representing growth (greens/blues) showing category-wise revenue sources.
- **Smart Warning Alerts:** Dynamically issues a warnings card if expenditures exceed income (i.e. `Total Expense > Total Income`).

### 2. Transaction Management (CRUD)
- **Search:** Instant debounce-like queries filtering database entries by title or description.
- **Dynamic Category Filtering:** Dropdowns categorized using clean HTML `<optgroup>` elements. Categories dynamically load only related options (e.g. *Salary, Freelance* for income; *Food, Utilities* for expenses) to ensure database schema consistency.
- **Server-Side Pagination:** Scale-ready implementation serving pages of transactions (default 5 items per page) instead of clogging memory with heavy single-page loads.
- **Create / Read / Update / Delete:** Fully functional endpoints synced instantly with UI states, complete with loading fallbacks, empty state illustrations, and success/error toast indicators.

### 3. Sleek responsive Theming
- **Comfortable Light Mode:** Implements a soothing warm-sepia Stone palette (`#fafaf9`) that reduces blue light glare (mimics Kindle paper white) with dark stone text.
- **Aesthetic Dark Mode:** A deep slate-slate base (`#0f172a`) with glowing radial background gradients.
- **Persisted Toggles:** Theme settings are stored in local storage to remain active across visits.
- **8+ Digit Safeguard:** Adaptive layouts utilizing CSS `clamp()` and ellipses (`...`) ensuring large numbers (e.g. ₹99,99,99,999.00) render seamlessly without breaking alignment.

---

## 🛠️ Tech Stack & Libraries

### Frontend
- **React (Vite)** — Fast SPA boilerplate with hot reloading.
- **React Router DOM** — Separate Client Routing (`/` for Dashboard, `/transactions` for the lists).
- **Recharts** — Lightweight, SVG-based charting library.
- **Lucide React** — Modern, clean icons.
- **React Hot Toast** — Rich alert notifications.

### Backend
- **Node.js & Express.js** — Fast, unopinionated backend server.
- **Mongoose** — ODM for modeling and validating MongoDB documents.
- **Cors & Dotenv** — Security policy controls and environment configuration management.

---

## 🏛️ System Architecture

The application is cleanly divided into a decoupled client-server structure:

```
mini-expense-tracker/
├── client/                     # React Single Page Application (Vite)
│   ├── public/                 # Static public assets
│   └── src/                    
│       ├── api/                # Axios configuration and backend query bindings
│       ├── components/         # Modular React views (Dashboard, Form, FilterBar, Navbar)
│       ├── App.jsx             # Global router setup, layout wrapper, and alerts
│       ├── index.css           # Styling system variables and keyframe animations
│       └── main.jsx            # DOM Renderer wrapped in BrowserRouter
├── server/                     # Express RESTful Backend API
│   ├── config/                 # Mongoose Connection setup
│   ├── controllers/            # Controller layers (Logic, validations, pagination, stats)
│   ├── middleware/             # Global error response handler
│   ├── models/                 # Database Document Models
│   ├── routes/                 # Endpoint path mapping
│   ├── seed.js                 # Database populating script
│   └── server.js               # Entry point binding servers, routers, and CORS
└── README.md
```

---

## 🗄️ Database Schema

The app uses a single MongoDB collection called `transactions` designed with structural constraints to ensure data integrity:

```mermaid
erDiagram
    TRANSACTION {
        ObjectId _id PK "Auto-generated"
        String title "Required (trim)"
        Number amount "Required (min: 0.01)"
        String type "Required ('income' | 'expense')"
        String category "Required"
        String description "Optional"
        Date date "Required"
        Date createdAt "Timestamp"
        Date updatedAt "Timestamp"
    }
```

---

## ⚙️ Prerequisites & Installation

Ensure you have **Node.js** (v16.x or higher) and **MongoDB** (or MongoDB Atlas cluster) installed.

### 1. Clone the project and configure the server:
```bash
# Navigate to the server folder
cd server

# Install dependencies
npm install

# Setup environmental variables
# Create a .env file and fill in:
PORT=5000
MONGO_URI=mongodb+srv://<user>:<password>@cluster0.7roqrhd.mongodb.net/mini-expense-tracker
```

### 2. Configure the client:
```bash
# Navigate to the client folder
cd ../client

# Install dependencies
npm install

# Setup environmental variables
# Create a .env file and fill in:
VITE_API_URL=http://localhost:5000/api/transactions
```

---

## 🗃️ Database Seeding

To quickly preview pagination, stats calculations, and double charts, run the seeding script. This clears existing records and seeds **10 realistic financial logs** covering different dates and categories.

```bash
# Navigate to server directory and run:
npm run seed
```
> [!NOTE]
> *This script will wipe the database clean before seeding to guarantee a perfect presentation alignment on the first load.*

---

## 🔌 API Documentation

| Method | Endpoint | Description | Query Parameters |
| --- | --- | --- | --- |
| **GET** | `/api/transactions` | Retrieves transactions | `page`, `limit`, `search`, `type`, `category` |
| **POST** | `/api/transactions` | Creates a transaction | N/A (JSON Body required) |
| **GET** | `/api/transactions/:id` | Get details of one record | N/A |
| **PUT** | `/api/transactions/:id` | Updates a transaction | N/A (JSON Body required) |
| **DELETE** | `/api/transactions/:id` | Deletes a transaction | N/A |
| **GET** | `/api/transactions/summary/stats` | Aggregated calculations | N/A (Returns overall stats & chart datasets) |

---

## 🎨 Design System & CSS Variables

The app implements a full design system using CSS variables, facilitating instant theme swapping and seamless component overrides.

```css
/* Color tokens in index.css */
:root {
  --bg-color: #0f172a; /* Slate 900 */
  --card-bg: #1e293b; /* Slate 800 */
  --text-primary: #f8fafc;
  --text-secondary: #94a3b8;
  --border-color: #334155;
  --input-bg: #0f172a;
  
  --primary-color: #3b82f6; /* Blue 500 */
  --success-color: #10b981;
  --danger-color: #ef4444;
}

body.light-mode {
  --bg-color: #fafaf9; /* Stone 50 (Warm Book White) */
  --card-bg: #ffffff; /* White */
  --text-primary: #292524; /* Stone 800 */
  --text-secondary: #78716c; /* Stone 500 */
  --border-color: #e7e5e4; /* Stone 200 */
  --input-bg: #f5f5f4; /* Stone 100 */
  
  --success-color: #15803d; /* Forest Green */
  --danger-color: #b91c1c; /* Crimson Red */
}
```

---

## 💡 Development Details & Best Practices

1. **State & URL Syncing:** Client filters hook into URL-like parameters, passing clean filters to Express router endpoints.
2. **Error Boundaries & Middleware:** The backend checks parameters and funnels MongoDB error codes (e.g. ValidationError) to client views using custom JSON response envelopes instead of crashing.
3. **Typography:** Styled using **Plus Jakarta Sans** with multiple fallback weights to ensure a professional editorial finish across devices.
4. **Decoupled API Hooks:** All requests use an isolated Axios module (`client/src/api/transactionApi.js`) keeping components decoupled from network logic.
