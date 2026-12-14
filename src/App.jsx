import { Routes, Route } from 'react-router-dom'
import Welcome from './pages/Welcome'
import Books from './pages/Books'
import Catalog from './pages/Catalog'
import BookDetail from './pages/BookDetail'

export default function App() {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/books" element={<Books />}>
        <Route index element={<Catalog />} />
        <Route path=":id" element={<BookDetail />} />
      </Route>
    </Routes>
  )
}