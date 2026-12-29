import { BasketItem } from './basket-item.entity';

export const DELIVERY_FEE = 200;
export const FREE_DELIVERY_FROM = 5000;

// Turns basket rows into the priced summary used by both the basket and checkout.
export function priceBasket(rows: BasketItem[]) {
  const items = rows.map(({ book, copies }) => ({
    bookId: book.id,
    title: book.title,
    author: book.author,
    price: book.price,
    stock: book.stock,
    copies,
    lineTotal: book.price * copies,
  }));
  const subtotal = items.reduce((sum, item) => sum + item.lineTotal, 0);
  const delivery = subtotal === 0 || subtotal >= FREE_DELIVERY_FROM ? 0 : DELIVERY_FEE;
  return {
    items,
    count: items.reduce((sum, item) => sum + item.copies, 0),
    subtotal,
    delivery,
    total: subtotal + delivery,
  };
}
