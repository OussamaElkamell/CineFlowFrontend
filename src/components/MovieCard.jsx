import { motion } from 'framer-motion'

const MovieCard = ({ movie, onClick }) => {
    return (
        <motion.div
            whileHover={{ y: -10, scale: 1.02 }}
            className="glass glass-hover rounded-xl overflow-hidden cursor-pointer w-[200px] flex-shrink-0 relative group"
            onClick={() => onClick(movie)}
        >
            <div className="aspect-[2/3] relative">
                <img
                    src={movie.poster_url || "https://via.placeholder.com/300x450"}
                    alt={movie.title}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-110"
                />
                <div className="absolute inset-0 bg-black/60 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center p-4">
                    <p className="text-white text-center font-bold">View Details</p>
                </div>
            </div>

            <div className="p-4">
                <h3 className="font-bold text-white mb-1 truncate">{movie.title}</h3>
                <p className="text-sm text-[var(--text-secondary)] flex justify-between">
                    <span>{movie.release_date?.split('-')[0]}</span>
                    <span className="text-[var(--accent)]">★ {movie.vote_average?.toFixed(1)}</span>
                </p>
            </div>
        </motion.div>
    )
}

export default MovieCard
