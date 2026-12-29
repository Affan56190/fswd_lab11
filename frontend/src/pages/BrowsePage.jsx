import React, { useMemo, useState } from 'react';
import BookCard from '../components/BookCard';
import { useBookstore } from '../context/BookstoreContext';

// Search, genre and sorting are only needed here, so they are local state.
const SORTS = {
  title: (a, b) => a.title.localeCompare(b.title),
  cheapest: (a, b) => a.price - b.price,
  rating: (a, b) => b.rating - a.rating,
};

export default function BrowsePage() {
  const { books, loading } = useBookstore();
  const [search, setSearch] = useState('');
  const [genre, setGenre] = useState('');
  const [sort, setSort] = useState('title');

  const genres = useMemo(() => [...new Set(books.map((book) => book.genre))].sort(), [books]);
  const visible = useMemo(() => {
    const text = search.trim().toLowerCase();
    return books
      .filter((book) => !genre || book.genre === genre)
      .filter((book) => `${book.title} ${book.author}`.toLowerCase().includes(text))
      .sort(SORTS[sort]);
  }, [books, search, genre, sort]);

  return (
    <>
      <h1>Find your next read</h1>
      <div className="filters">
        <input type="search" aria-label="Search" placeholder="Search by title or author" value={search} onChange={(e) => setSearch(e.target.value)} />
        <select aria-label="Genre" value={genre} onChange={(e) => setGenre(e.target.value)}>
          <option value="">All genres</option>
          {genres.map((name) => <option key={name}>{name}</option>)}
        </select>
        <select aria-label="Sort by" value={sort} onChange={(e) => setSort(e.target.value)}>
          <option value="title">Title A–Z</option>
          <option value="cheapest">Lowest price</option>
          <option value="rating">Best rated</option>
        </select>
      </div>
      <p className="hint">{loading ? 'Loading books...' : `${visible.length} book(s) found`}</p>
      <div className="grid">{visible.map((book) => <BookCard key={book.id} book={book} />)}</div>
    </>
  );
}
