# BookNest - Lab 11: React Components and State Management

BookNest is an online bookstore. This lab adds a React frontend, built from reusable components with one shared store, to a NestJS and PostgreSQL backend.

## Run it

You need Node.js 22 and a PostgreSQL database.

```bash
npm install
cp .env.example .env     # Windows: copy .env.example .env
# put your database address in .env
npm run build
npm start
```

Open http://localhost:3000. Six sample books are added the first time.

For development, run `npm run dev:api` and `npm run dev:web` in two terminals and open http://localhost:5173.

## Components

| Folder | Files |
|---|---|
| `frontend/src/pages` | `BrowsePage`, `BasketPage`, `OrdersPage`, `InventoryPage` |
| `frontend/src/components` | `Navbar`, `BookCard`, `ReviewBox`, `BasketTable`, `CheckoutForm`, `InventoryRow`, `EmptyMessage`, `Notice` |

## State management

- **Shared state** (page, customer, books, basket, orders, notice) is in `context/bookstoreReducer.js`. Only the reducer changes it, using actions such as `basket/loaded`.
- `context/BookstoreContext.jsx` provides that state and functions such as `addToBasket()`. Components read it with the `useBookstore()` hook.
- **Local state** (search text, sorting, form fields) stays in the component that uses it.
- `BrowsePage` uses `useMemo` so books are filtered again only when the books or filters change.

## API

| Method and path | Purpose |
|---|---|
| `GET /api/books`, `GET /api/books/:id` | Read books |
| `POST /api/books`, `PATCH /api/books/:id`, `DELETE /api/books/:id` | Manage books (header `x-role: staff`) |
| `GET /api/books/:id/reviews`, `POST /api/books/:id/reviews` | Reviews; posting updates the average rating |
| `GET /api/customers/:id/basket`, `POST /api/customers/:id/basket` | View basket, add a book |
| `PUT /api/customers/:id/basket/:bookId`, `DELETE /api/customers/:id/basket/:bookId` | Change copies, remove a book |
| `GET /api/orders?customerId=1`, `POST /api/orders` | Order history, checkout |
| `PATCH /api/orders/:id/cancel` | Cancel an order |

Checkout reduces stock and cancelling returns it. Delivery is Rs 200, or free from Rs 5,000.

There is no login: the customer number and the staff header are for the lab only.
