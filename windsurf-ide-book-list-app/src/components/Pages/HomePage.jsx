import { useNavigate } from 'react-router-dom'

const HomePage = () => {
  const navigate = useNavigate()

  const handleViewBooks = () => {
    navigate('/books')
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center px-4">
      <div className="text-center max-w-4xl mx-auto">
        {/* Main Title */}
        <h1 className="text-5xl md:text-7xl font-bold text-gray-800 mb-6 leading-tight">
          Welcome to our{' '}
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-purple-600">
            book list app
          </span>
        </h1>
        
        {/* Subtitle */}
        <h2 className="text-2xl md:text-3xl text-gray-600 mb-12 font-light">
          Browse our collection of books
        </h2>
        
        {/* Call to Action Button */}
        <button
          onClick={handleViewBooks}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white font-semibold py-4 px-8 rounded-full text-lg transition-all duration-300 transform hover:scale-105 hover:shadow-xl focus:outline-none focus:ring-4 focus:ring-blue-300"
        >
          View Books
        </button>
        
        {/* Decorative Elements */}
        <div className="mt-16 flex justify-center space-x-8 opacity-30">
          <div className="w-16 h-16 bg-blue-200 rounded-full animate-pulse"></div>
          <div className="w-12 h-12 bg-purple-200 rounded-full animate-pulse delay-75"></div>
          <div className="w-20 h-20 bg-indigo-200 rounded-full animate-pulse delay-150"></div>
        </div>
      </div>
    </div>
  )
}

export default HomePage
