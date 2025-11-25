# E-Commerce Product Management System

A TypeScript-based product management system that fetches and displays product information from the DummyJSON API with discount and tax calculations.

## Features

- Fetches product data from DummyJSON Products API
- Object-oriented design with Product class
- Discount calculation utility
- Tax calculation with category-based rates (groceries: 3%, others: 4.75%)
- Custom error handling
- Async/await for API calls

## Project Structure

```
e-commerce-system/
├── src/
│   ├── models/
│   │   └── Product.ts
│   ├── services/
│   │   └── apiService.ts
│   ├── utils/
│   │   ├── discountCalculator.ts
│   │   ├── errorHandler.ts
│   │   └── taxCalculator.ts
│   └── main.ts
├── dist/
├── package.json
└── tsconfig.json
```

## Installation

```bash
npm install
```

## Usage

Compile TypeScript:
```bash
npm run build
```

Run the application:
```bash
npm start
```

Or do both at once:
```bash
npm run dev
```

## How It Works

1. The app fetches product data from https://dummyjson.com/products
2. Creates Product instances for the first 5 products
3. Displays detailed information for each product
4. Calculates and shows:
   - Original price
   - Discount amount
   - Price after discount
   - Tax amount (based on category)
   - Final price

## Tax Rates

- Groceries: 3%
- All other categories: 4.75%
