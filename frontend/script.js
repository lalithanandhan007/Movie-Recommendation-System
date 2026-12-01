let allMovies = [];

async function loadMovies() {
    try {
        const response = await fetch("http://13.206.194.144:5000/movies");
        allMovies = await response.json();
        displayMovies(allMovies);
    } catch (error) {
        console.error("Error loading movies:", error);
    }
}

// Display all movies
function displayMovies(movies) {
    let output = "";

    movies.forEach(movie => {
        output += `
            <div class="card" onclick="showMovieDetails(${movie.id})">
                <img src="${movie.poster}" alt="${movie.title}">
                <h3>${movie.title}</h3>
                <p><strong>Genre:</strong> ${movie.genre}</p>
                <p><strong>⭐ Rating:</strong> ${movie.rating}</p>
            </div>
        `;
    });

    document.getElementById("movies").className = "";
    document.getElementById("movies").innerHTML = output;
}

// Search movies
document.getElementById("search").addEventListener("input", function () {
    const searchText = this.value.toLowerCase();

    const filteredMovies = allMovies.filter(movie =>
        movie.title.toLowerCase().includes(searchText)
    );

    displayMovies(filteredMovies);
});

// Display movie details
async function showMovieDetails(id) {
    try {
        const response = await fetch(
            `http://13.206.194.144:5000/movie/${id}`
        );

        const movie = await response.json();

        const recommendResponse = await fetch(
            `http://13.206.194.144:5000/recommend/${encodeURIComponent(movie.genre)}`
        );

        const recommendedMovies = await recommendResponse.json();

        const filteredRecommendations = recommendedMovies.filter(
            item => item.id !== movie.id
        );

        let output = `
            <div class="details-page">

                <button onclick="loadMovies()">← Back to Movies</button>

                <div class="details">
                    <img src="${movie.poster}" alt="${movie.title}">
                    <h3>${movie.title}</h3>
                    <p>Genre: ${movie.genre}</p>
                    <p>⭐ Rating: ${movie.rating}</p>
                </div>

                <h2 class="recommendation-title">Recommended Movies</h2>

                <div class="recommendations">
        `;

        filteredRecommendations.forEach(item => {
            output += `
                <div class="recommended-card"
                     onclick="showMovieDetails(${item.id})">

                    <img src="${item.poster}" alt="${item.title}">
                    <h3>${item.title}</h3>
                    <p>⭐ ${item.rating}</p>

                </div>
            `;
        });

        output += `
                </div>
            </div>
        `;

        const moviesContainer = document.getElementById("movies");
        moviesContainer.className = "details-mode";
        moviesContainer.innerHTML = output;

    } catch (error) {
        console.error("Error displaying movie:", error);
    }
}

// Load movies when page opens
loadMovies();