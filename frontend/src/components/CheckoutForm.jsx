import React, { useState } from 'react';
import { useBookstore } from '../context/BookstoreContext';

export default function CheckoutForm() {
  const { placeOrder } = useBookstore();
  const [sending, setSending] = useState(false);
  const [form, setForm] = useState({ name: '', phone: '', address: '', city: '', payment: 'Cash on Delivery' });
  const change = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  async function submit(event) {
    event.preventDefault();
    setSending(true);
    await placeOrder(form);
    setSending(false);
  }

  return (
    <form className="box fields" onSubmit={submit}>
      <h2>Delivery details</h2>
      <label>Full name<input name="name" required minLength={3} value={form.name} onChange={change} /></label>
      <label>Mobile<input name="phone" required placeholder="0300-1234567" pattern="03[0-9]{2}-?[0-9]{7}" title="Example: 0300-1234567" value={form.phone} onChange={change} /></label>
      <label>City<input name="city" required minLength={3} value={form.city} onChange={change} /></label>
      <label>Payment
        <select name="payment" value={form.payment} onChange={change}>
          <option>Cash on Delivery</option>
          <option>Bank Transfer</option>
        </select>
      </label>
      <label className="full">Address<textarea name="address" required minLength={10} value={form.address} onChange={change} /></label>
      <button className="btn" disabled={sending}>{sending ? 'Placing order...' : 'Place order'}</button>
    </form>
  );
}
