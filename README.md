# Mini E-Commerce (React)

Small e-commerce UI built as an assignment to demonstrate React fundamentals, component design, and state management.

## Features

- Fetches 15–20 products from the DummyJSON products API (`https://dummyjson.com/products?limit=20`).
- Product grid with name, price, category, stock and Add to Cart button.
- Search by product name, filter by category, and sort by price (Low → High, High → Low) with a clear filters button.
- Shopping cart with add, remove, and quantity update for each item.
- Shows total items in cart and total price, updating immediately on every change.
- Quantity is clamped so it cannot exceed the available stock for that product.
- Empty states for “No products found” and “Your cart is empty”.
- Cart state managed via React Context and persisted to `localStorage`.
- Product cards are memoized to avoid unnecessary re-renders when cart state changes.
- Simple responsive layout with basic CSS only (no UI libraries).

## Tech Stack

- React (functional components only)
- React Context for cart state
- Custom hook for products, filters, search and sort
- Fetch API for DummyJSON products
- Plain CSS (`globals.css`, `layout.css`)

## Running the project

```bash
npm install
npm start


The app will be available at http://localhost:3000.


4. File save karo.

5. Terminal me (project folder):

```bash
git add README.md
git commit -m "Update README for assignment"
git push

