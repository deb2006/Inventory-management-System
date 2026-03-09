# Inventory Management System

This project is an Angular application with a mock JSON Server backend, built for managing Products, Suppliers, and Orders.

## Features

- **Dashboard**: High-level overview of total products, low stock items, pending orders, and total suppliers. *(Fixed Change Detection bug preventing metrics from displaying)*
- **Products**: View, add, edit, and delete inventory products. Tracks quantity and low-stock reorder levels.
- **Suppliers**: Manage supplier contacts and details.
- **Orders**: Track incoming part orders.

## Getting Started

### Prerequisites
- Node.js
- Angular CLI (`npm install -g @angular/cli`)

### Running the application locally

This project requires two separate processes to run simultaneously: the backend mock API and the frontend Angular server.

1. **Install dependencies**
   ```bash
   npm install
   ```

2. **Start the backend JSON Server**
   ```bash
   npm run server
   ```
   *The backend will run on `http://localhost:3000`*

3. **Start the frontend Angular Application**
   ```bash
   npm start
   ```
   *The frontend will run on `http://localhost:4200`*

## Recent Bugfixes

- **Dashboard Reactivity:** Injected `ChangeDetectorRef` into the dashboard component so that asynchronous network calls (`forkJoin` to multiple endpoints) appropriately trigger Angular's change detection in non-Zone scenarios, allowing the UI to display the received metrics accurately instead of remaining at `0`.
