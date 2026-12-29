import React, { createContext, useContext, useEffect, useReducer } from 'react';
import { bookstoreReducer, initialState } from './bookstoreReducer';

const BookstoreContext = createContext(null);

// Sends a request to the NestJS API and returns the JSON answer.
async function request(path, method = 'GET', body) {
  const response = await fetch(`/api${path}`, {
    method,
    headers: { 'Content-Type': 'application/json', 'x-role': 'staff' },
    body: body && JSON.stringify(body),
  });
  if (response.status === 204) return null;
  const data = await response.json();
  if (!response.ok) throw new Error(data.errors.join(', '));
  return data;
}

export function BookstoreProvider({ children }) {
  const [state, dispatch] = useReducer(bookstoreReducer, initialState);
  const { customerId, page, notice } = state;
  const basketPath = `/customers/${customerId}/basket`;

  const showNotice = (text, type = 'success') => dispatch({ type: 'notice/shown', notice: { text, type } });

  // Runs an action, shows the result to the user and reports whether it worked.
  async function run(action, successText) {
    try {
      await action();
      if (successText) showNotice(successText);
      return true;
    } catch (error) {
      showNotice(error.message, 'error');
      return false;
    }
  }

  const loadBooks = async () => dispatch({ type: 'books/loaded', books: await request('/books') });
  const setBasket = (basket) => dispatch({ type: 'basket/loaded', basket });

  // Books are refreshed on every page change so that stock and ratings stay correct.
  useEffect(() => {
    run(loadBooks).then((ok) => ok || dispatch({ type: 'loading/stopped' }));
  }, [page]);

  // "current" stops a slow answer for the previous customer from replacing the new one.
  useEffect(() => {
    let current = true;
    run(async () => {
      const basket = await request(basketPath);
      if (current) setBasket(basket);
    });
    return () => { current = false; };
  }, [customerId]);

  useEffect(() => {
    if (page !== 'orders') return undefined;
    let current = true;
    run(async () => {
      const orders = await request(`/orders?customerId=${customerId}`);
      if (current) dispatch({ type: 'orders/loaded', orders });
    });
    return () => { current = false; };
  }, [page, customerId]);

  useEffect(() => {
    if (!notice) return undefined;
    const timer = setTimeout(() => dispatch({ type: 'notice/hidden' }), 3500);
    return () => clearTimeout(timer);
  }, [notice]);

  const value = {
    ...state,
    openPage: (name) => dispatch({ type: 'page/opened', page: name }),
    changeCustomer: (id) => dispatch({ type: 'customer/changed', customerId: id }),

    addToBasket: (book) =>
      run(async () => setBasket(await request(basketPath, 'POST', { bookId: book.id, copies: 1 })), `"${book.title}" added to basket`),
    changeCopies: (bookId, copies) =>
      run(async () => setBasket(await request(`${basketPath}/${bookId}`, 'PUT', { copies }))),
    removeFromBasket: (bookId) =>
      run(async () => setBasket(await request(`${basketPath}/${bookId}`, 'DELETE')), 'Book removed from basket'),

    placeOrder: (details) =>
      run(async () => {
        await request('/orders', 'POST', { ...details, customerId });
        setBasket(initialState.basket);
        dispatch({ type: 'page/opened', page: 'orders' });
      }, 'Order placed, thank you!'),
    cancelOrder: (id) =>
      run(async () => {
        await request(`/orders/${id}/cancel`, 'PATCH');
        dispatch({ type: 'orders/loaded', orders: await request(`/orders?customerId=${customerId}`) });
      }, `Order #${id} cancelled`),

    addBook: (book) => run(async () => { await request('/books', 'POST', book); await loadBooks(); }, 'Book added'),
    editBook: (id, changes) => run(async () => { await request(`/books/${id}`, 'PATCH', changes); await loadBooks(); }, 'Book updated'),
    deleteBook: (id) =>
      run(async () => {
        await request(`/books/${id}`, 'DELETE');
        await loadBooks();
        setBasket(await request(basketPath)); // the book may have been in the basket
      }, 'Book deleted'),

    loadReviews: (bookId) => request(`/books/${bookId}/reviews`),
    postReview: (bookId, review) =>
      run(async () => { await request(`/books/${bookId}/reviews`, 'POST', review); await loadBooks(); }, 'Review posted'),
  };

  return <BookstoreContext.Provider value={value}>{children}</BookstoreContext.Provider>;
}

export function useBookstore() {
  const context = useContext(BookstoreContext);
  if (!context) throw new Error('useBookstore must be used inside BookstoreProvider');
  return context;
}
