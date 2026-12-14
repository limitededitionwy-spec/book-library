import { Outlet } from 'react-router-dom'

export default function Books() {
  return (
    <div>
      <h1>Book Library</h1>
      <Outlet />
    </div>
  )
}