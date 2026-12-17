export function createMovieCard(movie) {
  const card = document.createElement("article");
  card.className = "movie-card";

  const poster = document.createElement("img");
  poster.className = "movie-poster";
  poster.src = movie.image_url;
  poster.alt = `Póster de ${movie.title}`;
  poster.loading = "lazy";

  const info = document.createElement("div");
  info.className = "movie-info";

  const title = document.createElement("h2");
  title.className = "movie-title";
  title.textContent = movie.title;

  const year = document.createElement("p");
  year.className = "movie-year";
  year.textContent = movie.year;

  const rating = document.createElement("div");
  rating.className = "movie-rating";

  const star = document.createElement("span");
  star.className = "star";
  star.textContent = "★";

  const score = document.createElement("span");
  score.textContent = Number(movie.stars).toFixed(1);

  rating.append(star, score);
  info.append(title, year, rating);
  card.append(poster, info);

  return card;
}