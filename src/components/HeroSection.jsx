import { motion } from 'framer-motion'
import { Play } from 'lucide-react'

const HeroSection = ({ movie }) => {
    if (!movie) return null

    return (
        <div className="relative h-[80vh] w-full overflow-hidden">
            {/* Background Image */}
            <div
                className="absolute inset-0 bg-cover bg-center"
                style={{ backgroundImage: `url(${movie.backdrop_url || movie.poster_url})` }}
            >
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--bg-dark)] via-[var(--bg-dark)]/80 to-transparent" />
                <div className="absolute inset-0 bg-gradient-to-r from-[var(--bg-dark)] via-transparent to-transparent" />
            </div>

            {/* Content */}
            <div className="container relative h-full flex items-center z-10 pt-20">
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8 }}
                    className="max-w-2xl"
                >
                    <motion.h1
                        initial={{ opacity: 0, x: -20 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ delay: 0.3, duration: 0.8 }}
                        className="text-6xl font-bold mb-4 gradient-text leading-tight"
                    >
                        {movie.title}
                    </motion.h1>

                    <div className="flex items-center gap-4 text-sm text-[var(--text-secondary)] mb-6">
                        <span className="glass px-3 py-1 rounded-full text-white">
                            {movie.release_date?.split('-')[0]}
                        </span>
                        <span>★ {movie.vote_average?.toFixed(1)} Rating</span>
                        <span>{movie.original_language?.toUpperCase()}</span>
                    </div>

                    <p className="text-lg text-[var(--text-secondary)] mb-8 line-clamp-3">
                        {movie.overview}
                    </p>

                    <div className="flex gap-4">
                        <button className="bg-[var(--accent)] text-black px-8 py-3 rounded-full font-bold flex items-center gap-2 hover:bg-white transition-colors">
                            <Play className="w-5 h-5 fill-current" />
                            Watch Now
                        </button>
                        <button className="glass px-8 py-3 rounded-full font-bold hover:bg-white/10 transition-colors">
                            More Info
                        </button>
                    </div>
                </motion.div>
            </div>
        </div>
    )
}

export default HeroSection
