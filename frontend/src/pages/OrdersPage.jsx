import React from 'react';
import EmptyMessage from '../components/EmptyMessage';
import { useBookstore } from '../context/BookstoreContext';
import { formatDate, rupees } from '../utils/format';

export default function OrdersPage() {
  const { orders, cancelOrder } = useBookstore();
  return (
    <>
      <h1>My orders</h1>
      {orders.length === 0 && <EmptyMessage text="You have not ordered anything yet." />}
      {orders.map((order) => (
        <article key={order.id} className="box">
          <div className="row">
            <h3>Order #{order.id}</h3>
            <span className={`status ${order.status.toLowerCase()}`}>{order.status}</span>
          </div>
          <p className="hint">{formatDate(order.placedAt)} · {order.payment} · {order.city}</p>
          <ul>{order.lines.map((line) => <li key={line.bookId}>{line.copies} × {line.title}</li>)}</ul>
          <div className="row">
            <strong>{rupees(order.total)}</strong>
            {order.status === 'Placed' && <button className="btn danger" onClick={() => cancelOrder(order.id)}>Cancel order</button>}
          </div>
        </article>
      ))}
    </>
  );
}
