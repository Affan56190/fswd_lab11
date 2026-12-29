import React from 'react';
import Navbar from './components/Navbar';
import Notice from './components/Notice';
import { useBookstore } from './context/BookstoreContext';
import BasketPage from './pages/BasketPage';
import BrowsePage from './pages/BrowsePage';
import InventoryPage from './pages/InventoryPage';
import OrdersPage from './pages/OrdersPage';

const PAGES = { browse: BrowsePage, basket: BasketPage, orders: OrdersPage, inventory: InventoryPage };

export default function App() {
  const { page } = useBookstore();
  const Page = PAGES[page];
  return (
    <>
      <Navbar />
      <main>
        <Page />
      </main>
      <Notice />
    </>
  );
}
