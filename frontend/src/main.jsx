import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { BookstoreProvider } from './context/BookstoreContext';
import './styles.css';

createRoot(document.getElementById('root')).render(
  <BookstoreProvider>
    <App />
  </BookstoreProvider>
);
