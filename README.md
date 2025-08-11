# Mahsara App

Mahsara App is a web-based inventory, sales, and reporting management system built with Next.js and TypeScript. It provides tools for managing products, customers, sales, and generating business reports.

## Features

- **Dashboard**: View key metrics, recent sales, revenue charts, and top products.
- **Inventory Management**: Track products, stock levels, and edit product details.
- **Sales Management**: Create sales, manage customers, print receipts, and track payments.
- **Reports**: Generate and view business performance reports.
- **Responsive Layout**: Optimized for desktop and mobile devices.

## Tech Stack

- **Frontend**: Next.js, React, TypeScript
- **State Management**: Redux Toolkit (Slices)
- **Backend/Database**: Supabase
- **Styling**: TailwindCSS
- **Linting**: ESLint, Prettier

## Project Structure

- `app/`: Next.js app routes and global styles
- `components/`: Shared React components
- `features/`: Feature-based modules (Dashboard, Inventory, Sales, Layout, HomePage)
- `lib/`: Data fetching and utility functions
- `services/`: Supabase client setup
- `types/`: TypeScript type definitions
- `public/`: Static assets (fonts, images)

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Configure environment variables:**
   - Inside `.env.local`, fill in your Supabase credentials.

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Open [http://localhost:3000](http://localhost:3000) in your browser.**

## Scripts

- `npm run dev` — Start development server
- `npm run build` — Build for production
- `npm run start` — Start production server

## Contributing

Pull requests and issues are welcome. Please follow conventional commit messages and ensure code passes linting and tests.

## License

This project is licensed under the MIT License.
