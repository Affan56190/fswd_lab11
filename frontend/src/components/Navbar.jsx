import React, { useState } from 'react';
import { useBookstore } from '../context/BookstoreContext';

const LINKS = { browse: 'Browse', basket: 'Basket', orders: 'My orders', inventory: 'Inventory' };

export default function Navbar() {
  const { page, basket, customerId, openPage, changeCustomer } = useBookstore();
  const [idText, setIdText] = useState(String(customerId));

  function handleCustomer(event) {
    setIdText(event.target.value);
    const id = Number(event.target.value);
    if (Number.isInteger(id) && id > 0 && id < 1000000) changeCustomer(id);
  }

  return (
    <header className="navbar">
      <strong className="logo">BookNest</strong>
      <nav>
        {Object.entries(LINKS).map(([name, label]) => (
          <button key={name} className={page === name ? 'link active' : 'link'} onClick={() => openPage(name)}>
            {label}{name === 'basket' && basket.count > 0 && ` (${basket.count})`}
          </button>
        ))}
      </nav>
      <label className="customer">
        Customer no.
        <input type="number" min="1" value={idText} onChange={handleCustomer} onBlur={() => setIdText(String(customerId))} />
      </label>
    </header>
  );
}
