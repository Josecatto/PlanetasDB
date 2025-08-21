// URL de la API para obtener todos los planetas (usamos limit alto para obtener todos, hay ~11)
const apiUrl = 'https://dragonball-api.com/api/planets?limit=20';

// Función para cargar y renderizar los planetas
async function loadPlanets() {
    const grid = document.getElementById('grid');
    const loading = document.getElementById('loading');

    try {
        const response = await fetch(apiUrl);
        if (!response.ok) throw new Error('Error al cargar los planetas');
        const data = await response.json();
        
        // Ocultar loading
        loading.style.display = 'none';

        // Renderizar cada planeta en una tarjeta
        data.items.forEach(planet => {
            const card = document.createElement('article');
            card.className = 'card';
            card.innerHTML = `
                <img src="${planet.image}" alt="${planet.name}">
                <h2>${planet.name}</h2>
                <a href="detail.html?id=${planet.id}">Ver detalle</a>
            `;
            grid.appendChild(card);
        });
    } catch (error) {
        loading.textContent = 'Error: ' + error.message;
        loading.style.color = 'red';
    }
}

// Cargar al iniciar
loadPlanets();