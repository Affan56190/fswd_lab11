import React from 'react';
import { useBookstore } from '../context/BookstoreContext';

export default function EmptyMessage({ text }) {
  const { openPage } = useBookstore();
  return (
    <div className="box empty">
      <p>{text}</p>
      <button className="btn" onClick={() => openPage('browse')}>Browse books</button>
    </div>
  );
}
