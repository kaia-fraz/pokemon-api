const nameElement = document.getElementById('pokemon-name');
const imageElement = document.getElementById('pokemon-image');
const container = document.getElementById('output');

let currentIndex = 1; // Start at Bulbasaur (ID 1)

// Function to fetch and display a single Pokémon
async function showPokemon(id) {
    try {
        const response = await fetch(`https://pokeapi.co/api/v2/pokemon/${id}`);
        const data = await response.json();

        // Display Pokémon name and image
        nameElement.textContent = data.name.toUpperCase();
        imageElement.src = data.sprites.front_default;

        // Optional: show types, abilities, etc.
        container.innerHTML = `
            <li>Type: ${data.types.map(t => t.type.name).join(', ')}</li>
            <li>Height: ${data.height}</li>
            <li>Weight: ${data.weight}</li>
        `;
    } catch (error) {
        console.error("Error fetching Pokémon:", error);
    }
}

// Buttons for navigation
document.getElementById('next').addEventListener('click', () => {
    currentIndex++;
    showPokemon(currentIndex);
});

document.getElementById('prev').addEventListener('click', () => {
    if (currentIndex > 1) {
        currentIndex--;
        showPokemon(currentIndex);
    }
});

// Show the first Pokémon when the page loads
showPokemon(currentIndex);
