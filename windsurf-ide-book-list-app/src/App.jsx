import { Routes, Route } from 'react-router-dom'
import HomePage from './components/Pages/HomePage'
import BooksPage from './components/Pages/BooksPage'
import BookDetailPage from './components/Pages/BookDetailPage'

function App() {
  return (
    <Routes>
      <Route path="/" element={<HomePage />} />
      <Route path="/books" element={<BooksPage />} />
      <Route path="/books/:id" element={<BookDetailPage />} />
    </Routes>
  )
}

export default App
