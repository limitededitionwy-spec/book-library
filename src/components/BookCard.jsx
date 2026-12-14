import { Link } from 'react-router-dom'

export default function BookCard({ title, author, genre, availability, url }) {
  return (
    <div style={{ border: '1px solid #ccc', borderRadius: 8, padding: 16, margin: 8, width: 220 }}>
      <h3>{title}</h3>
      <p>Author: {author}</p>
      <p>Genre: {genre}</p>
      <p>Availability: {availability}</p>
      <Link to={url}>View book</Link>
    </div>
  )
}