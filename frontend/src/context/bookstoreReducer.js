// All shared state of the app, and the only function allowed to change it.
export const initialState = {
  page: 'browse',
  customerId: 1,
  books: [],
  basket: { items: [], count: 0, subtotal: 0, delivery: 0, total: 0 },
  orders: [],
  loading: true,
  notice: null, // { text, type: 'success' | 'error' }
};

export function bookstoreReducer(state, action) {
  switch (action.type) {
    case 'page/opened':
      return { ...state, page: action.page };
    case 'customer/changed':
      return { ...state, customerId: action.customerId, basket: initialState.basket, orders: [] };
    case 'books/loaded':
      return { ...state, books: action.books, loading: false };
    case 'basket/loaded':
      return { ...state, basket: action.basket };
    case 'orders/loaded':
      return { ...state, orders: action.orders };
    case 'loading/stopped':
      return { ...state, loading: false };
    case 'notice/shown':
      return { ...state, notice: action.notice };
    case 'notice/hidden':
      return { ...state, notice: null };
    default:
      return state;
  }
}
