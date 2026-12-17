import { getMovies } from "./services/movieService.js";
import { createMovieCard } from "./components/movieCard.js";
import { renderPagination } from "./components/pagination.js";

const ITEMS_PER_PAGE = 12;

const moviesGrid = document.getElementById("movies-grid");
const paginationContainer = document.getElementById("pagination");
const statusMessage = document.getElementById("status-message");

let allMovies = [];
let currentPage = 1;

function showMessage(text) {
  statusMessage.textContent = text;
  statusMessage.hidden = false;
}

function hideMessage() {
  statusMessage.hidden = true;
  statusMessage.textContent = "";
}

function renderPage(page) {
  currentPage = page;
  const start = (page - 1) * ITEMS_PER_PAGE;
  const end = start + ITEMS_PER_PAGE;
  const moviesToShow = allMovies.slice(start, end);

  moviesGrid.innerHTML = "";
  const fragment = document.createDocumentFragment();

  moviesToShow.forEach((movie) => {
    fragment.appendChild(createMovieCard(movie));
  });

  moviesGrid.appendChild(fragment);

  const totalPages = Math.ceil(allMovies.length / ITEMS_PER_PAGE);
  renderPagination({
    container: paginationContainer,
    currentPage,
    totalPages,
    onPageChange: (newPage) => {
      renderPage(newPage);
      window.scrollTo({ top: 0, behavior: "smooth" });
    },
  });
}

async function init() {
  showMessage("Cargando catálogo de películas...");

  try {
    allMovies = await getMovies();

    if (!Array.isArray(allMovies) || allMovies.length === 0) {
      showMessage("No se encontraron películas disponibles.");
      return;
    }

    hideMessage();
    renderPage(1);
  } catch (error) {
    console.error(error);
    showMessage("Ocurrió un error al cargar las películas. Intenta nuevamente.");
  }
}

init();