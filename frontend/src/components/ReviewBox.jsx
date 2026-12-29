import React, { useEffect, useState } from 'react';
import { useBookstore } from '../context/BookstoreContext';
import { formatDate } from '../utils/format';

const BLANK = { reader: '', score: '5', comment: '' };

export default function ReviewBox({ bookId }) {
  const { loadReviews, postReview } = useBookstore();
  const [reviews, setReviews] = useState([]);
  const [status, setStatus] = useState('Loading reviews...');
  const [form, setForm] = useState(BLANK);
  const change = (event) => setForm({ ...form, [event.target.name]: event.target.value });

  async function refresh() {
    try {
      const list = await loadReviews(bookId);
      setReviews(list);
      setStatus(list.length ? '' : 'Be the first to review this book.');
    } catch (error) {
      setStatus(error.message);
    }
  }

  useEffect(() => { refresh(); }, [bookId]);

  async function submit(event) {
    event.preventDefault();
    if (await postReview(bookId, { ...form, score: Number(form.score) })) {
      setForm(BLANK);
      refresh();
    }
  }

  return (
    <div className="reviews">
      {status && <p className="hint">{status}</p>}
      {reviews.map((review) => (
        <p key={review.id}>
          <strong>{review.reader}</strong> ★ {review.score} <small className="hint">{formatDate(review.postedAt)}</small>
          <br />{review.comment}
        </p>
      ))}
      <form onSubmit={submit}>
        <input name="reader" aria-label="Your name" placeholder="Your name" required minLength={2} maxLength={60} value={form.reader} onChange={change} />
        <select name="score" aria-label="Score" value={form.score} onChange={change}>
          {[5, 4, 3, 2, 1].map((score) => <option key={score} value={score}>{score} / 5</option>)}
        </select>
        <textarea name="comment" aria-label="Your review" placeholder="Your review" required minLength={5} maxLength={500} value={form.comment} onChange={change} />
        <button className="btn">Post review</button>
      </form>
    </div>
  );
}
