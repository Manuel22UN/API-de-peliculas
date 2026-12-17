const API_URL = "https://devsapihub.com/api-movies";

export async function getMovies() {
  const response = await fetch(API_URL, {
    method: "GET",
    headers: {
      Accept: "application/json",
    },
  });

  if (!response.ok) {
    throw new Error(`Error HTTP ${response.status} al obtener las películas.`);
  }

  return await response.json();
}