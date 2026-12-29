import React, { useState } from 'react';
import { useBookstore } from '../context/BookstoreContext';

export default function InventoryRow({ book }) {
  const { editBook, deleteBook } = useBookstore();
  const [price, setPrice] = useState(book.price);
  const [stock, setStock] = useState(book.stock);
  const changed = Number(price) !== book.price || Number(stock) !== book.stock;

  function remove() {
    if (window.confirm(`Delete "${book.title}"?`)) deleteBook(book.id);
  }

  return (
    <tr>
      <td>{book.title}<br /><small className="hint">{book.author}</small></td>
      <td>{book.genre}</td>
      <td><input type="number" min="1" aria-label={`Price of ${book.title}`} value={price} onChange={(e) => setPrice(e.target.value)} /></td>
      <td><input type="number" min="0" aria-label={`Stock of ${book.title}`} value={stock} onChange={(e) => setStock(e.target.value)} /></td>
      <td className="actions">
        <button className="btn" disabled={!changed || price === '' || stock === ''} onClick={() => editBook(book.id, { price: Number(price), stock: Number(stock) })}>Save</button>
        <button className="btn danger" onClick={remove}>Delete</button>
      </td>
    </tr>
  );
}
