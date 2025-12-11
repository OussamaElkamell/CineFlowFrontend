const API_BASE = "http://localhost:8000/api/v1"

export async function getPopularMovies() {
    try {
        const res = await fetch(`${API_BASE}/movies/popular`)
        return await res.json()
    } catch (e) {
        console.error("Failed to fetch popular movies", e)
        return { results: [] }
    }
}

export async function getMovieDetails(id) {
    try {
        const res = await fetch(`${API_BASE}/movies/${id}`)
        return await res.json()
    } catch (e) {
        console.error("Failed to fetch movie details", e)
        return null
    }
}

export async function getRecommendations(id) {
    try {
        const res = await fetch(`${API_BASE}/movies/${id}/recommendations`)
        return await res.json()
    } catch (e) {
        console.error("Failed to fetch recommendations", e)
        return { results: [] }
    }
}

export async function searchMovies(query) {
    try {
        const res = await fetch(`${API_BASE}/search?query=${encodeURIComponent(query)}`)
        return await res.json()
    } catch (e) {
        console.error("Failed to search movies", e)
        return { results: [] }
    }
}
