# Food Order History Tracking System

A full-stack mobile application developed for tracking and managing food order history. This project demonstrates a robust integration between a React Native (Expo) frontend and a Node.js Express backend with a MySQL database.

## Professional Overview

This application serves as a practical implementation of a mobile-first order management system. It features a clean, high-performance user interface designed with modern aesthetics and a scalable backend architecture. The system allows users to view their historical orders in a list format and dive into specific order details through a seamless navigation flow.

## Technical Stack

### Frontend
- **React Native (Expo)**: Cross-platform mobile development framework.
- **React Navigation**: Implementation of native stack navigation for fluid screen transitions.
- **Expo Constants & Modules**: Dynamic host discovery for seamless API communication across different environments (Physical Device vs Emulator).

### Backend
- **Node.js**: Asynchronous event-driven JavaScript runtime.
- **Express.js**: Minimalist web framework for building RESTful APIs.
- **MySQL**: Relational database management system for persistent data storage.
- **CORS**: Cross-Origin Resource Sharing enabled for secure frontend-backend communication.

## System Architecture

```mermaid
graph TD
    subgraph "Mobile Client (React Native)"
        UI[User Interface]
        NAV[React Navigation Stack]
        API_CLIENT[Fetch API Client]
    end

    subgraph "Backend Server (Node.js/Express)"
        REST[REST API Endpoints]
        POOL[MySQL Connection Pool]
    end

    subgraph "Database (MySQL)"
        DB[(Food Order DB)]
    end

    UI --> NAV
    NAV --> API_CLIENT
    API_CLIENT -- "HTTP GET /orders" --> REST
    REST --> POOL
    POOL --> DB
```

## Database Schema

The system utilizes a relational structure to ensure data integrity and efficient querying.

```mermaid
erDiagram
    ORDERS {
        int id PK
        varchar(30) order_code
        date date
        decimal(10_2) total_price
    }
```

## Key Features

- **Dynamic Order Listing**: Real-time fetching and rendering of order history using a high-performance FlatList.
- **Smart API Routing**: Custom logic to automatically detect the development server IP address, ensuring the app works on both physical devices and emulators without manual configuration.
- **Detailed Order View**: Context-aware navigation that passes complex data objects between screens.
- **Optimized UI/UX**: Premium design with shadow effects, custom typography, and a tailored color palette (#EEF3FA, #0B1B37).

## Installation and Setup

### Prerequisites
- Node.js (v16.x or higher)
- MySQL Server
- Expo Go app (for mobile testing)

### Backend Configuration
1. Navigate to the backend directory:
   ```bash
   cd backend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Initialize the database:
   - Import the `schema.sql` file into your MySQL server.
   - Ensure the database `task_10_food_order_history` is created.
4. Start the server:
   ```bash
   node server.js
   ```
   *The server will run on http://localhost:5010*

### Frontend Configuration
1. Navigate to the frontend directory:
   ```bash
   cd frontend
   ```
2. Install dependencies:
   ```bash
   npm install
   ```
3. Start the Expo development server:
   ```bash
   npx expo start
   ```
4. Scan the QR code with the Expo Go app to view the application.

## API Documentation

### Get All Orders
- **Endpoint**: `GET /orders`
- **Description**: Retrieves a list of all historical orders sorted by date.
- **Response Format**:
  ```json
  [
    {
      "id": 1,
      "order_code": "FD-9021",
      "date": "2026-03-11",
      "total_price": "24.90"
    }
  ]
  ```

---
*Developed as part of the Mobile Application Development (MAD) Series.*
