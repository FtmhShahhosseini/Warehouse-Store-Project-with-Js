# Nely Cosmetic Inventory Management

A lightweight desktop inventory management application developed for **Nely Cosmetic**, an online cosmetics store.

The application helps manage products, monitor stock levels, record purchases and sales, and calculate the total value of inventory through a simple and user-friendly interface.

## Features

- **Product Management:** Add, edit, delete, and view products.
- **Inventory Tracking:** Monitor available, low-stock, and out-of-stock products.
- **Sales Management:** Record product sales and automatically update stock quantities.
- **Purchase Management:** Register new purchases and increase inventory.
- **Product Search:** Search products by name or category.
- **Inventory Report:** Calculate and display the total value of available inventory.
- **Data Persistence:** Store data locally using LocalStorage.

## Technologies Used

- HTML5
- CSS3
- JavaScript
- Electron
- LocalStorage

## Installation & Setup

1. Clone the repository:

   ```bash
   git clone YOUR_REPOSITORY_URL
   ```

2. Navigate to the project directory:

   ```bash
   cd nely-inventory
   ```

3. Install dependencies:

   ```bash
   npm install
   ```

4. Start the application:

   ```bash
   npm start
   ```

## Build

To build the Windows application:

```bash
npm run build
```

## Project Structure

```text
nely-inventory/
├── index.html
├── style.css
├── app.js
├── main.js
├── package.json
└── README.md
```

## Data Storage

The application uses browser LocalStorage to save inventory data locally. Data is stored on the current device and is not synchronized across multiple devices.

## Developer

**Nely Cosmetic Inventory Management**

Developed as a JavaScript project using Electron.

---

*Simple inventory management for a growing cosmetics business.*
