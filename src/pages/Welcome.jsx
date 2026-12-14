import { Link } from 'react-router-dom'

export default function Welcome() {
  return (
    <div>
      <h1>Welcome to the Book Library</h1>
      <Link to="/books">Go to the catalog</Link>
    </div>
  )
}