import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search } from 'lucide-react'
import HeroSection from './components/HeroSection'
import RecommendationRow from './components/RecommendationRow'
import { getPopularMovies, searchMovies, getRecommendations } from './api/client'
import './App.css' // We might remove this if using index.css primarily, or keep for specific overrides

function App() {
  const [featuredMovie, setFeaturedMovie] = useState(null)
  const [popularMovies, setPopularMovies] = useState([])
  const [recommendations, setRecommendations] = useState([])
  const [searchQuery, setSearchQuery] = useState('')
  const [searchResults, setSearchResults] = useState([])
  const [selectedMovie, setSelectedMovie] = useState(null)

  useEffect(() => {
    loadInitialData()
  }, [])

  const loadInitialData = async () => {
    const popular = await getPopularMovies()
    if (popular.results && popular.results.length > 0) {
      setPopularMovies(popular.results)
      setFeaturedMovie(popular.results[0]) // First movie as hero

      // Load recs for the first movie initially
      const recs = await getRecommendations(popular.results[0].id)
      setRecommendations(recs.results || [])
    }
  }

  const handleSearch = async (e) => {
    e.preventDefault()
    if (!searchQuery.trim()) return
    const results = await searchMovies(searchQuery)
    setSearchResults(results.results || [])
  }

  const handleMovieClick = async (movie) => {
    setFeaturedMovie(movie)
    setSelectedMovie(movie)
    const recs = await getRecommendations(movie.id)
    setRecommendations(recs.results || [])
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  return (
    <div className="min-h-screen bg-transparent">
      {featuredMovie && <HeroSection movie={featuredMovie} />}

      <div className="container relative z-10 -mt-32 pb-20">

        {/* Search Bar */}
        <div className="glass rounded-xl p-4 mb-12 max-w-2xl mx-auto flex items-center gap-4">
          <Search className="text-secondary w-6 h-6" />
          <form onSubmit={handleSearch} className="flex-1">
            <input
              type="text"
              placeholder="Search for movies..."
              className="w-full bg-transparent border-none outline-none text-white text-lg placeholder-slate-500"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </form>
        </div>

        {/* Search Results */}
        {searchResults.length > 0 && (
          <div className="mb-12">
            <h2 className="text-2xl mb-6">Search Results</h2>
            <RecommendationRow movies={searchResults} onMovieClick={handleMovieClick} />
          </div>
        )}

        {/* Main Recommendations */}
        <div className="mb-12">
          <h2 className="text-2xl mb-6 flex items-center gap-2">
            Because you watched <span className="gradient-text">{featuredMovie?.title}</span>
          </h2>
          <RecommendationRow movies={recommendations} onMovieClick={handleMovieClick} />
        </div>

        {/* Popular Section */}
        <div>
          <h2 className="text-2xl mb-6">Trending Now</h2>
          <RecommendationRow movies={popularMovies} onMovieClick={handleMovieClick} />
        </div>

      </div>
    </div>
  )
}

export default App
