import { useParams, useNavigate } from 'react-router-dom'
import { useState, useEffect } from 'react'
import useBooks from '../../hooks/useBooks'

const BookDetailPage = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const [book, setBook] = useState(null)
  const { getBookById } = useBooks()

  useEffect(() => {
    const foundBook = getBookById(id)
    setBook(foundBook)
  }, [id, getBookById])

  if (!book) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-4">Book not found</h2>
          <button
            onClick={() => navigate('/books')}
            className="text-blue-600 hover:text-blue-800 font-medium"
          >
            ← Back to Books
          </button>
        </div>
      </div>
    )
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Navigation */}
        <div className="mb-8">
          <button
            onClick={() => navigate('/books')}
            className="text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200 mb-4"
          >
            ← Back to Books
          </button>
        </div>

        {/* Book Details */}
        <div className="bg-white rounded-lg shadow-lg overflow-hidden">
          <div className="p-8">
            {/* Header */}
            <div className="flex flex-col lg:flex-row lg:items-start lg:justify-between mb-8">
              <div className="flex-1">
                <div className="flex items-center mb-4">
                  <span className="inline-block bg-blue-100 text-blue-800 text-sm font-semibold px-3 py-1 rounded-full mr-4">
                    {book.genre}
                  </span>
                  <span className="text-gray-500 text-lg">{book.year}</span>
                </div>
                
                <h1 className="text-4xl font-bold text-gray-900 mb-4 leading-tight">
                  {book.title}
                </h1>
                
                <p className="text-xl text-gray-600 mb-6">
                  by <span className="font-semibold">{book.author}</span>
                </p>
              </div>
            </div>

            {/* Book Info Grid */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Pages</h3>
                <p className="text-gray-600">{book.pages}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">Publisher</h3>
                <p className="text-gray-600">{book.publisher}</p>
              </div>
              <div className="bg-gray-50 p-4 rounded-lg">
                <h3 className="font-semibold text-gray-900 mb-2">ISBN</h3>
                <p className="text-gray-600 text-sm">{book.isbn}</p>
              </div>
            </div>

            {/* Description */}
            <div className="mb-8">
              <h2 className="text-2xl font-bold text-gray-900 mb-4">About this book</h2>
              <p className="text-gray-700 leading-relaxed text-lg">
                {book.fullDescription}
              </p>
            </div>

            {/* Action Buttons */}
            <div className="flex flex-col sm:flex-row gap-4">
              <button className="flex-1 bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-3 px-6 rounded-lg transition-all duration-200 transform hover:scale-105">
                Add to Reading List
              </button>
              <button className="flex-1 bg-gray-200 hover:bg-gray-300 text-gray-800 font-semibold py-3 px-6 rounded-lg transition-colors duration-200">
                Share Book
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default BookDetailPage
