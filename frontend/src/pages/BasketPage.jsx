import React from 'react';
import BasketTable from '../components/BasketTable';
import CheckoutForm from '../components/CheckoutForm';
import EmptyMessage from '../components/EmptyMessage';
import { useBookstore } from '../context/BookstoreContext';

export default function BasketPage() {
  const { basket } = useBookstore();
  return (
    <>
      <h1>Your basket</h1>
      {basket.items.length === 0 ? <EmptyMessage text="Your basket is empty." /> : <><BasketTable /><CheckoutForm /></>}
    </>
  );
}
