# MedFind 💊

A modern, responsive e-commerce web application for licensed pharmaceutical and healthcare delivery, organized into separate `frontend/` (React + Vite) and `backend/` (Java + MySQL) directories.

## 📁 Project Structure

```text
Complete_project/
├── frontend/                  # React + Vite SPA
│   ├── public/
│   ├── src/
│   │   ├── components/        # Shared layout & UI components (with index.js)
│   │   ├── context/           # Global AppContext state
│   │   ├── data/              # Product catalog & constants
│   │   └── pages/             # Modular page folders (each with components/ & index.js)
│   │       ├── HomePage/
│   │       ├── MedicinesPage/
│   │       ├── DetailsPage/
│   │       ├── CartPage/
│   │       ├── ProfilePage/
│   │       └── index.js
│   ├── index.html
│   ├── package.json
│   └── vite.config.js
└── backend/                   # Java + JDBC MySQL CLI backend
    ├── lib/                   # MySQL Connector/J JAR
    ├── sql/                   # Database schema & seed script
    ├── src/pharmacare/        # Java source files (Main, DBConnection, Medicine, MedicineDAO)
    └── out/                   # Compiled Java classes
```

## ✨ Features

- **Dynamic SPA Routing**: Seamless switching between Home, Catalog, Medicine Details, Shopping Bag, and User Profile views.
- **Universal Header & Search**: Real-time autocomplete search with keyboard shortcut (`Ctrl+K`), quick category filtering, and direct product navigation.
- **Interactive Mini-Cart Drawer**: Slide-out cart drawer with live free shipping progress bar (`$35` free delivery threshold) and quantity adjustments.
- **Full Catalog & Filtering**: Filter medications by category, prescription requirement (OTC vs. Rx), price range, and sort by price, rating, or name.
- **Product Details**: High-resolution image preview, stock indicators, clinical composition, dosage instructions, manufacturer specs, and related product recommendations.
- **Complete Shopping Bag & Checkout**: Financial breakdown (subtotal, coupon discounts, shipping, 5% tax), interactive coupon codes (`WELCOME15`, `FREESHIP`, `SAVE5`), address form, multiple payment methods (COD, Cards, UPI), and order confirmation receipts.
- **User Profile & Order Tracking**: Order tracking stepper, saved medicines wishlist with 1-click move to bag, prescription upload simulator, and account delivery preferences.
- **Theme Switcher**: Dark and light mode toggle with local storage persistence.
- **Toast Notifications**: Floating alerts for cart actions, wishlist toggles, and coupon applications.

## 🚀 Getting Started

### Frontend (`frontend/`)

1. Navigate to the frontend directory and install dependencies:
```bash
cd frontend
npm install
```

2. Start the development server:
```bash
npm run dev
```
Open [http://localhost:3000](http://localhost:3000) in your browser.

3. Production build:
```bash
npm run build
```
The optimized production bundle will be created in `frontend/dist/`.

### Backend (`backend/`)

1. Import `backend/sql/pharmacare.sql` into your MySQL server.
2. Compile and run from `backend/`:
```bash
cd backend
javac -cp "lib/mysql-connector-j.jar" -d out src/pharmacare/*.java src/pharmacare/dao/*.java
java -cp "out;lib/mysql-connector-j.jar" pharmacare.Main
```
