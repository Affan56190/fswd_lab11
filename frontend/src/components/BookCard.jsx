import React, { useState } from 'react';
import { useBookstore } from '../context/BookstoreContext';
import { rupees } from '../utils/format';
import ReviewBox from './ReviewBox';

export default function BookCard({ book }) {
  const { addToBasket } = useBookstore();
  const [open, setOpen] = useState(false);
  const soldOut = book.stock === 0;

  return (
    <article className="box book">
      <small className="genre">{book.genre}</small>
      <h3>{book.title}</h3>
      <p className="author">by {book.author}</p>
      <p>{book.summary}</p>
      <p className="meta">
        <span>{book.rating ? `★ ${book.rating} / 5` : 'Not rated yet'}</span>
        <span className={book.stock <= 3 ? 'low' : ''}>{soldOut ? 'Sold out' : `${book.stock} in stock`}</span>
      </p>
      <div className="row">
        <strong>{rupees(book.price)}</strong>
        <button className="btn plain" aria-expanded={open} onClick={() => setOpen(!open)}>Reviews</button>
        <button className="btn" disabled={soldOut} onClick={() => addToBasket(book)}>Add</button>
      </div>
      {open && <ReviewBox bookId={book.id} />}
    </article>
  );
}
