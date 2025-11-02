# Apex Emporium

Welcome to Apex Emporium, a modern, feature-rich e-commerce product showcase website built with Next.js, React, and Tailwind CSS. This project serves as a prime example of a professional e-commerce platform, focusing on a clean aesthetic, intuitive user experience, and smooth interactions.

![Apex Emporium Screenshot](https://picsum.photos/seed/apex/1200/600)

## Table of Contents
- [Live Demo](#live-demo)
- [Features](#features)
- [Tech Stack](#tech-stack)
- [Project Structure](#project-structure)
- [Getting Started](#getting-started)
  - [Prerequisites](#prerequisites)
  - [Installation](#installation)
- [About the Author](#about-the-author)

## Live Demo
(Link to the deployed application will be here.)

## Features

Apex Emporium is packed with features designed to provide a comprehensive and engaging shopping experience:

- **Modern UI/UX**: A sophisticated design with a professional color palette, modern typography, and subtle animations.
- **Hero Section**: A prominent hero banner on the homepage to feature promotions and new arrivals.
- **Dynamic Product Grid**: A responsive grid showcasing products with essential details:
  - High-quality product images
  - Product name, price, and customer rating
  - "Quick View" and "Add to Wishlist" actions on hover
- **Advanced Filtering & Sorting**:
  - Filter by product category (Electronics, Clothing, Home, Sports)
  - Filter by a dynamic price range using a slider
  - Sort products by Price (Low-High, High-Low), Rating, and Newest
- **Product Search**: Instantly search for products by name or description.
- **Product Details Modal**: A "Quick View" modal displays:
  - Larger product image
  - Full product description
  - Options for size and color
  - Quantity selector before adding to cart
- **Shopping Cart**:
  - Seamlessly add or remove items.
  - A slide-in cart sidebar for an unobtrusive view of the cart's contents.
  - Displays items, quantities, and subtotal.
- **Wishlist**: Users can save their favorite items to a wishlist for later.
- **Fully Responsive**: The layout is optimized for all screen sizes, from mobile phones to widescreen desktops.
- **Help & About Pages**: Dedicated sections for user support and information about the company.

## Tech Stack

This project is built with a modern, scalable, and performant tech stack:

- **Framework**: [Next.js 15](https://nextjs.org/) (App Router)
- **Language**: [TypeScript](https://www.typescriptlang.org/)
- **Styling**: [Tailwind CSS](https://tailwindcss.com/)
- **UI Components**: [Shadcn/ui](https://ui.shadcn.com/)
- **State Management**: React Context API with `useReducer` for robust client-side state.
- **Icons**: [Lucide React](https://lucide.dev/guide/packages/lucide-react)
- **Linting & Formatting**: ESLint and Prettier (integrated with Next.js)

## Project Structure

The project follows a standard Next.js App Router structure, with a clear separation of concerns.

```
/
├── src/
│   ├── app/                # Main application routes
│   │   ├── (pages)/        # Page routes (about, help)
│   │   ├── layout.tsx      # Root layout
│   │   └── page.tsx        # Homepage
│   ├── components/         # Reusable React components
│   │   ├── ui/             # Shadcn/ui components
│   │   └── ...             # Custom components (Header, Footer, ProductCard, etc.)
│   ├── data/               # Static data (e.g., product information)
│   ├── hooks/              # Custom React hooks (e.g., use-store for state management)
│   ├── lib/                # Utility functions and type definitions
│   └── styles/             # Global styles
└── ...                     # Config files (tailwind, next, etc.)
```

## Getting Started

Follow these instructions to get a local copy of the project up and running.

### Prerequisites

- [Node.js](https://nodejs.org/) (v18.x or later)
- [npm](https://www.npmjs.com/) or [yarn](https://yarnpkg.com/)

### Installation

1.  **Clone the repository:**
    ```sh
    git clone https://github.com/your-username/apex-emporium.git
    cd apex-emporium
    ```

2.  **Install dependencies:**
    ```sh
    npm install
    # or
    yarn install
    ```

3.  **Run the development server:**
    ```sh
    npm run dev
    # or
    yarn dev
    ```

The application will be available at `http://localhost:9002`.

## About the Author

This project was designed and developed by **Abhinaba Roy Pradhan**.

- **Email**: [abhinabapradhan@gmail.com](mailto:abhinabapradhan@gmail.com)

Feel free to reach out with any questions, feedback, or collaboration inquiries!
