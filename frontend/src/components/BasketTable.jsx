import React from 'react';
import { useBookstore } from '../context/BookstoreContext';
import { rupees } from '../utils/format';

const MAX_COPIES = 5; // same limit as the API

export default function BasketTable() {
  const { basket, changeCopies, removeFromBasket } = useBookstore();
  return (
    <section className="box">
      <div className="scroll">
        <table>
          <thead><tr><th>Book</th><th>Price</th><th>Copies</th><th>Total</th><th /></tr></thead>
          <tbody>
            {basket.items.map((item) => (
              <tr key={item.bookId}>
                <td>{item.title}<br /><small className="hint">{item.author}</small></td>
                <td>{rupees(item.price)}</td>
                <td className="stepper">
                  <button className="btn plain" aria-label={`One less ${item.title}`} disabled={item.copies === 1} onClick={() => changeCopies(item.bookId, item.copies - 1)}>−</button>
                  <span>{item.copies}</span>
                  <button className="btn plain" aria-label={`One more ${item.title}`} disabled={item.copies >= Math.min(MAX_COPIES, item.stock)} onClick={() => changeCopies(item.bookId, item.copies + 1)}>+</button>
                </td>
                <td>{rupees(item.lineTotal)}</td>
                <td><button className="btn danger" onClick={() => removeFromBasket(item.bookId)}>Remove</button></td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <dl className="summary">
        <dt>Subtotal</dt><dd>{rupees(basket.subtotal)}</dd>
        <dt>Delivery</dt><dd>{basket.delivery ? rupees(basket.delivery) : 'Free'}</dd>
        <dt><strong>Total</strong></dt><dd><strong>{rupees(basket.total)}</strong></dd>
      </dl>
    </section>
  );
}
