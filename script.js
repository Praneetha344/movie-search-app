const apiKey = "f9a563fa2f44d6fb24bfdd4e04eac61f";

function searchMovie() {
  const query = document.getElementById("searchInput").value.trim();
  const url = `https://api.themoviedb.org/3/search/movie?api_key=${apiKey}&query=${encodeURIComponent(query)}`;

  fetch(url)
    .then(res => res.json())
    .then(data => {
      if (data.results.length > 0) {
        const movie = data.results[0];
        const movieId = movie.id;
        const posterUrl = `https://image.tmdb.org/t/p/w500${movie.poster_path}`;
        
        // Fetch credits (actors & director)
        fetch(`https://api.themoviedb.org/3/movie/${movieId}/credits?api_key=${apiKey}`)
          .then(res => res.json())
          .then(credits => {
            const cast = credits.cast.slice(0, 3); // top 3 actors
            const director = credits.crew.find(person => person.job === "Director");

          let castHTML = `
  <h3 style="margin-top: 30px;">Top Cast:</h3>
  <div class="cast-container">
`;

cast.forEach(actor => {
  const profileImage = actor.profile_path
    ? `https://image.tmdb.org/t/p/w185${actor.profile_path}`
    : "https://via.placeholder.com/120x180?text=No+Image";

  castHTML += `
    <div class="cast-card">
      <img src="${profileImage}" alt="${actor.name}" />
      <p>${actor.name}</p>
    </div>
  `;
});

castHTML += `</div>`;


           document.getElementById("movieResult").innerHTML = `
  <div class="movie-card">
    <img class="poster" src="${posterUrl}" alt="${movie.title}" />
    <div class="movie-details">
      <h2>${movie.title} <span class="year">(${movie.release_date?.slice(0, 4) || 'N/A'})</span></h2>
      <p class="overview">${movie.overview}</p>
      <p><strong>Rating:</strong> <span class="rating">${movie.vote_average}/10</span></p>
      <p><strong>Director:</strong> ${director?.name || 'N/A'}</p>
    </div>
  </div>
  ${castHTML}
`;

          });
      } else {
        document.getElementById("movieResult").innerHTML = "<p>No movie found!</p>";
      }
    })
    .catch(err => {
      document.getElementById("movieResult").innerHTML = "<p>Error fetching data.</p>";
      console.error(err);
    });
}
