import React from 'react';
import { useBookstore } from '../context/BookstoreContext';

export default function Notice() {
  const { notice } = useBookstore();
  return <div role="status">{notice && <p className={`notice ${notice.type}`}>{notice.text}</p>}</div>;
}
