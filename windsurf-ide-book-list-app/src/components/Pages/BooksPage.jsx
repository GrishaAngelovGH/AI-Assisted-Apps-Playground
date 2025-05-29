import { useNavigate } from 'react-router-dom'
import useBooks from '../../hooks/useBooks'

const BooksPage = () => {
  const navigate = useNavigate()
  const { books } = useBooks()

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-12">
          <button
            onClick={() => navigate('/')}
            className="mb-6 text-blue-600 hover:text-blue-800 font-medium transition-colors duration-200"
          >
            ← Back to Home
          </button>
          <h1 className="text-4xl md:text-5xl font-bold text-gray-900 mb-4">
            Our Book Collection
          </h1>
          <p className="text-xl text-gray-600 max-w-2xl mx-auto">
            Discover amazing stories from our curated collection of books
          </p>
        </div>

        {/* Books Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {books.map((book) => (
            <div
              key={book.id}
              className="bg-white rounded-lg shadow-md hover:shadow-xl transition-shadow duration-300 overflow-hidden"
            >
              <div className="p-6">
                <div className="flex justify-between items-start mb-3">
                  <span className="inline-block bg-blue-100 text-blue-800 text-xs font-semibold px-2.5 py-0.5 rounded">
                    {book.genre}
                  </span>
                  <span className="text-gray-500 text-sm">{book.year}</span>
                </div>

                <h3 className="text-xl font-bold text-gray-900 mb-2 line-clamp-2 h-[60px]">
                  {book.title}
                </h3>

                <p className="text-gray-600 font-medium mb-3">
                  by {book.author}
                </p>

                <p className="text-gray-700 text-sm leading-relaxed mb-4 line-clamp-3 h-[70px]">
                  {book.description}
                </p>

                <button
                  onClick={() => navigate(`/books/${book.id}`)}
                  className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-2 px-4 rounded-lg transition-all duration-200 transform hover:scale-105"
                >
                  Read More
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Footer */}
        <div className="text-center mt-16">
          <p className="text-gray-600">
            Can't find what you're looking for?{' '}
            <button className="text-blue-600 hover:text-blue-800 font-medium">
              Suggest a book
            </button>
          </p>
        </div>
      </div>
    </div>
  )
}

export default BooksPage
