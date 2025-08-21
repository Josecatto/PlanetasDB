// Obtener el ID del planeta de la URL
const urlParams = new URLSearchParams(window.location.search);
const planetId = urlParams.get('id');

if (!planetId) {
  document.getElementById('loading').textContent = 'Error: No se proporcionó ID de planeta.';
  document.getElementById('loading').style.color = 'red';
} else {
  const apiUrl = `https://dragonball-api.com/api/planets/${planetId}`;

  async function loadDetail() {
    const loading = document.getElementById('loading');
    try {
      const response = await fetch(apiUrl);
      if (!response.ok) throw new Error('Error al cargar el detalle del planeta');
      const planet = await response.json();

      loading.style.display = 'none';

      document.getElementById('planet-name').textContent = planet.name;
      document.getElementById('planet-img').src = planet.image;
      document.getElementById('planet-desc').textContent = planet.description;

    } catch (error) {
      loading.textContent = 'Error: ' + error.message;
      loading.style.color = 'red';
    }
  }

  loadDetail();
}
