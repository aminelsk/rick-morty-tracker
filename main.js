const apiUrl = "https://rickandmortyapi.com/api/character?page=1";
const charactersContainer = document.querySelector(".characters");
const footerCenter = document.querySelector(".footer-center");

function createCharacterCard(character) {
  return `
    <a class="card-link" href="${character.url}" target="_blank" rel="noopener">
      <div class="card">
        <img src="${character.image}" alt="${character.name}">
        <h2>${character.name}</h2>
        <p><strong>Espèce :</strong> ${character.species}</p>
        <p><strong>Genre :</strong> ${character.gender}</p>
        <p><strong>Statut :</strong> ${character.status}</p>
        <p><strong>Origine :</strong> ${character.origin.name}</p>
      </div>
    </a>
  `;
}

function renderCharacters(characters) {
  charactersContainer.innerHTML = characters.map(createCharacterCard).join("");
  if (footerCenter) {
    footerCenter.textContent = `${characters.length} Personnages`;
  }
}

async function loadCharacters() {
  try {
    const response = await fetch(apiUrl);
    if (!response.ok) {
      throw new Error(`Erreur HTTP ${response.status}`);
    }

    const data = await response.json();
    const characters = (data.results || []).slice(0, 20);
    renderCharacters(characters);
  } catch (error) {
    console.error("Erreur de chargement des personnages:", error);
    charactersContainer.innerHTML = '<p class="error">Impossible de charger les personnages.</p>';
  }
}

document.addEventListener("DOMContentLoaded", loadCharacters);
