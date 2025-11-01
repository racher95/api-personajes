// URL base de la API
const API_BASE_URL = "https://rickandmortyapi.com/api";

// Variables para controlar el estado de la aplicación
let currentPage = 1;
let currentFilters = {
  name: "",
  status: "",
  gender: "",
};

// Obtener elementos del HTML
const charactersGrid = document.getElementById("charactersGrid");
const loading = document.getElementById("loading");
const errorDiv = document.getElementById("error");
const searchInput = document.getElementById("searchInput");
const searchBtn = document.getElementById("searchBtn");
const statusFilter = document.getElementById("statusFilter");
const genderFilter = document.getElementById("genderFilter");
const randomBtn = document.getElementById("randomBtn");
const paginationDiv = document.getElementById("pagination");
const statsDiv = document.getElementById("stats");

// Conectar eventos de los botones y filtros
searchBtn.addEventListener("click", handleSearch);
searchInput.addEventListener("keypress", (e) => {
  if (e.key === "Enter") handleSearch();
});
statusFilter.addEventListener("change", handleFilterChange);
genderFilter.addEventListener("change", handleFilterChange);
randomBtn.addEventListener("click", getRandomCharacter);

// Iniciar la aplicación cuando carga la página
init();

// Función principal que inicia todo
async function init() {
  await loadCharacters();
  await loadStats();
}

// Función para obtener y mostrar los personajes de la API
async function loadCharacters(page = 1) {
  try {
    showLoading();
    hideError();

    // Construir la URL con los filtros aplicados
    let url = `${API_BASE_URL}/character/?page=${page}`;

    if (currentFilters.name) {
      url += `&name=${encodeURIComponent(currentFilters.name)}`;
    }
    if (currentFilters.status) {
      url += `&status=${currentFilters.status}`;
    }
    if (currentFilters.gender) {
      url += `&gender=${currentFilters.gender}`;
    }

    const response = await fetch(url);

    if (!response.ok) {
      throw new Error("No se encontraron personajes");
    }

    const data = await response.json();

    displayCharacters(data.results);
    createPagination(data.info);
    currentPage = page;
  } catch (error) {
    console.error("Error:", error);
    showError(error.message);
  } finally {
    hideLoading();
  }
}

function displayCharacters(characters) {
  charactersGrid.innerHTML = "";

  characters.forEach((character, index) => {
    const card = createCharacterCard(character);
    charactersGrid.appendChild(card);
  });
}

// Crear la tarjeta HTML de cada personaje
function createCharacterCard(character) {
  const card = document.createElement("div");
  card.className = "character-card";

  // Construir el HTML con la info del personaje
  card.innerHTML = `
        <img src="${character.image}" alt="${character.name}">
        <div class="character-info">
            <h2>${character.name}</h2>

            <div class="character-detail">
                <span class="detail-label">Estado:</span>
                <span class="status ${character.status.toLowerCase()}">${translateStatus(
    character.status
  )}</span>
            </div>

            <div class="character-detail">
                <span class="detail-label">Especie:</span>
                <span class="detail-value">${character.species}</span>
            </div>

            <div class="character-detail">
                <span class="detail-label">Género:</span>
                <span class="detail-value">${translateGender(
                  character.gender
                )}</span>
            </div>

            <div class="character-detail">
                <span class="detail-label">Origen:</span>
                <span class="detail-value">${character.origin.name}</span>
            </div>

            <div class="character-detail">
                <span class="detail-label">Ubicación:</span>
                <span class="detail-value">${character.location.name}</span>
            </div>

            <div class="character-detail">
                <span class="detail-label">Episodios:</span>
                <span class="detail-value">${character.episode.length}</span>
            </div>
        </div>
    `;

  return card;
}

// Crear los botones de paginación
function createPagination(info) {
  paginationDiv.innerHTML = "";

  const totalPages = info.pages;

  // Botón de página anterior
  const prevBtn = document.createElement("button");
  prevBtn.textContent = "← Anterior";
  prevBtn.disabled = !info.prev;
  prevBtn.addEventListener("click", () => loadCharacters(currentPage - 1));
  paginationDiv.appendChild(prevBtn);

  // Calcular qué páginas mostrar
  const pagesToShow = 5;
  let startPage = Math.max(1, currentPage - Math.floor(pagesToShow / 2));
  let endPage = Math.min(totalPages, startPage + pagesToShow - 1);

  if (endPage - startPage < pagesToShow - 1) {
    startPage = Math.max(1, endPage - pagesToShow + 1);
  }

  // Agregar primera página si no está en el rango
  if (startPage > 1) {
    const firstBtn = createPageButton(1);
    paginationDiv.appendChild(firstBtn);

    // Agregar "..." si hay páginas saltadas
    if (startPage > 2) {
      const dots = document.createElement("span");
      dots.textContent = "...";
      dots.style.padding = "12px";
      dots.style.color = "var(--text-light)";
      paginationDiv.appendChild(dots);
    }
  }

  // Crear botones para el rango de páginas
  for (let i = startPage; i <= endPage; i++) {
    const pageBtn = createPageButton(i);
    paginationDiv.appendChild(pageBtn);
  }

  if (endPage < totalPages) {
    if (endPage < totalPages - 1) {
      const dots = document.createElement("span");
      dots.textContent = "...";
      dots.style.padding = "12px";
      dots.style.color = "var(--text-light)";
      paginationDiv.appendChild(dots);
    }

    const lastBtn = createPageButton(totalPages);
    paginationDiv.appendChild(lastBtn);
  }

  const nextBtn = document.createElement("button");
  nextBtn.textContent = "Siguiente →";
  nextBtn.disabled = !info.next;
  nextBtn.addEventListener("click", () => loadCharacters(currentPage + 1));
  paginationDiv.appendChild(nextBtn);
}

/**
 * Crear botón de página
 */
function createPageButton(page) {
  const btn = document.createElement("button");
  btn.textContent = page;
  if (page === currentPage) {
    btn.classList.add("active");
  }
  btn.addEventListener("click", () => loadCharacters(page));
  return btn;
}

// Obtener las estadísticas generales (total de personajes, ubicaciones, episodios)
async function loadStats() {
  try {
    // Hacer las 3 peticiones al mismo tiempo para que sea más rápido
    const [charactersRes, locationsRes, episodesRes] = await Promise.all([
      fetch(`${API_BASE_URL}/character`),
      fetch(`${API_BASE_URL}/location`),
      fetch(`${API_BASE_URL}/episode`),
    ]);

    const charactersData = await charactersRes.json();
    const locationsData = await locationsRes.json();
    const episodesData = await episodesRes.json();

    displayStats({
      characters: charactersData.info.count,
      locations: locationsData.info.count,
      episodes: episodesData.info.count,
    });
  } catch (error) {
    console.error("Error cargando estadísticas:", error);
  }
}

// Mostrar las estadísticas en las tarjetas superiores
function displayStats(stats) {
  statsDiv.innerHTML = `
        <div class="stat-card">
            <h3>${stats.characters}</h3>
            <p>Personajes</p>
        </div>
        <div class="stat-card">
            <h3>${stats.locations}</h3>
            <p>Ubicaciones</p>
        </div>
        <div class="stat-card">
            <h3>${stats.episodes}</h3>
            <p>Episodios</p>
        </div>
    `;
}

// Manejar la búsqueda de personajes
function handleSearch() {
  currentFilters.name = searchInput.value.trim();
  currentPage = 1;
  loadCharacters(1);
}

// Manejar cambios en los filtros de estado y género
function handleFilterChange() {
  currentFilters.status = statusFilter.value;
  currentFilters.gender = genderFilter.value;
  currentPage = 1;
  loadCharacters(1);
}

// Obtener un personaje al azar
async function getRandomCharacter() {
  try {
    showLoading();
    hideError();

    // Primero necesitamos saber cuántos personajes hay en total
    const infoResponse = await fetch(`${API_BASE_URL}/character`);
    const infoData = await infoResponse.json();
    const totalCharacters = infoData.info.count;

    // Generar un número aleatorio entre 1 y el total
    const randomId = Math.floor(Math.random() * totalCharacters) + 1;

    // Pedir ese personaje específico
    const response = await fetch(`${API_BASE_URL}/character/${randomId}`);

    if (!response.ok) {
      throw new Error("Error al obtener personaje aleatorio");
    }

    const character = await response.json();

    // Mostrar solo ese personaje y quitar la paginación
    displayCharacters([character]);
    paginationDiv.innerHTML = "";
  } catch (error) {
    console.error("Error:", error);
    showError(error.message);
  } finally {
    hideLoading();
  }
}

// Funciones para traducir los estados y géneros del inglés al español
function translateStatus(status) {
  const translations = {
    Alive: "Vivo",
    Dead: "Muerto",
    unknown: "Desconocido",
  };
  return translations[status] || status;
}

function translateGender(gender) {
  const translations = {
    Male: "Masculino",
    Female: "Femenino",
    Genderless: "Sin género",
    unknown: "Desconocido",
  };
  return translations[gender] || gender;
}

// Funciones para manejar el estado de carga y errores
function showLoading() {
  loading.style.display = "block";
  charactersGrid.style.display = "none";
}

function hideLoading() {
  loading.style.display = "none";
  charactersGrid.style.display = "grid";
}

function showError(message) {
  errorDiv.style.display = "block";
  errorDiv.querySelector("p").textContent = `❌ ${message}`;
  charactersGrid.style.display = "none";
  paginationDiv.innerHTML = "";
}

function hideError() {
  errorDiv.style.display = "none";
}
