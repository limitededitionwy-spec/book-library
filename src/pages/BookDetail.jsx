import { useParams, Link } from 'react-router-dom'

export default function BookDetail() {
  const { id } = useParams()

  return (
    <div>
      <h2>Book ID: {id}</h2>
      <Link to="/books">Back to catalog</Link>
    </div>
  )
}
