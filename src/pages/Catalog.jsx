import { Link, useSearchParams } from 'react-router-dom'
import BookCard from '../components/BookCard'

const books = [
  { id: 'BK01', title: 'The Secret Garden', author: 'Frances Hodgson Burnett', genre: 'Fiction', availability: 'Available' },
  { id: 'BK02', title: 'A Brief History of Time', author: 'Stephen Hawking', genre: 'Science', availability: 'On loan' },
  { id: 'BK03', title: 'The Time Machine', author: 'H. G. Wells', genre: 'Fiction', availability: 'Available' },
  { id: 'BK04', title: 'Cosmos', author: 'Carl Sagan', genre: 'Science', availability: 'Available' },
]

export default function Catalog() {
  const [searchParams] = useSearchParams()
  const genre = searchParams.get('genre')

  return (
    <div>
      <nav>
        <Link to="/books?genre=fiction">Fiction</Link>{' | '}
        <Link to="/books?genre=science">Science</Link>
      </nav>

      {genre && <p><strong>Selected genre: {genre}</strong></p>}

      <div style={{ display: 'flex', flexWrap: 'wrap' }}>
        {books.map((book) => (
          <BookCard
            key={book.id}
            title={book.title}
            author={book.author}
            genre={book.genre}
            availability={book.availability}
            url={`/books/${book.id}`}
          />
        ))}
      </div>
    </div>
  )
}