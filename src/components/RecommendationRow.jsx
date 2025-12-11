import { useRef } from 'react'
import { motion } from 'framer-motion'
import { ChevronRight, ChevronLeft } from 'lucide-react'
import MovieCard from './MovieCard'

const RecommendationRow = ({ movies, onMovieClick }) => {
    const rowRef = useRef(null)

    const scroll = (offset) => {
        if (rowRef.current) {
            rowRef.current.scrollBy({ left: offset, behavior: 'smooth' })
        }
    }

    if (!movies || movies.length === 0) return null

    return (
        <div className="relative group">
            {/* Scroll Buttons */}
            <button
                onClick={() => scroll(-500)}
                className="absolute left-0 top-1/2 -translate-y-1/2 z-20 bg-black/50 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-0"
            >
                <ChevronLeft className="w-8 h-8 text-white" />
            </button>

            <button
                onClick={() => scroll(500)}
                className="absolute right-0 top-1/2 -translate-y-1/2 z-20 bg-black/50 p-2 rounded-full opacity-0 group-hover:opacity-100 transition-opacity disabled:opacity-0"
            >
                <ChevronRight className="w-8 h-8 text-white" />
            </button>

            {/* Row */}
            <div
                ref={rowRef}
                className="flex gap-6 overflow-x-auto pb-4 scrollbar-hide snap-x"
                style={{ scrollbarWidth: 'none', msOverflowStyle: 'none' }}
            >
                {movies.map((movie, index) => (
                    <motion.div
                        key={movie.id}
                        initial={{ opacity: 0, x: 20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: index * 0.05 }}
                        className="snap-center"
                    >
                        <MovieCard movie={movie} onClick={onMovieClick} />
                    </motion.div>
                ))}
            </div>
        </div>
    )
}

export default RecommendationRow
