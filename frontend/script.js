async function loadMovies() {
    const response = await fetch("http://13.206.194.144:5000/movies");
    const movies = await response.json();

    let output = "";

    movies.forEach(movie => {
        output += `
        <div class="card">
            <img src="${movie.poster}" alt="${movie.title}">
            <h3>${movie.title}</h3>
            <p><strong>Genre:</strong> ${movie.genre}</p>
            <p><strong>⭐ Rating:</strong> ${movie.rating}</p>
        </div>
        `;
    });

    document.getElementById("movies").innerHTML = output;
}
