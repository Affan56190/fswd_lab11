import React, { useState } from 'react';
import InventoryRow from '../components/InventoryRow';
import { useBookstore } from '../context/BookstoreContext';

const BLANK = { title: '', author: '', genre: '', price: '', stock: '', summary: '' };

export default function InventoryPage() {
  const { books, addBook } = useBookstore();
  const [form, setForm] = useState(BLANK);
  const change = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  async function submit(event) {
    event.preventDefault();
    const added = await addBook({ ...form, price: Number(form.price), stock: Number(form.stock) });
    if (added) setForm(BLANK);
  }

  return (
    <>
      <h1>Inventory</h1>
      <form className="box fields" onSubmit={submit}>
        <h2>Add a book</h2>
        <label>Title<input name="title" required value={form.title} onChange={change} /></label>
        <label>Author<input name="author" required value={form.author} onChange={change} /></label>
        <label>Genre<input name="genre" required value={form.genre} onChange={change} /></label>
        <label>Price (Rs)<input name="price" type="number" min="1" required value={form.price} onChange={change} /></label>
        <label>Copies in stock<input name="stock" type="number" min="0" required value={form.stock} onChange={change} /></label>
        <label className="full">Summary<textarea name="summary" required value={form.summary} onChange={change} /></label>
        <button className="btn">Add book</button>
      </form>
      <section className="box scroll">
        <table>
          <thead><tr><th>Book</th><th>Genre</th><th>Price</th><th>Stock</th><th /></tr></thead>
          {/* The key includes price and stock so a row resets after it is saved */}
          <tbody>{books.map((book) => <InventoryRow key={`${book.id}-${book.price}-${book.stock}`} book={book} />)}</tbody>
        </table>
      </section>
    </>
  );
}
