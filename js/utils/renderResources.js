import resourcesData from '../data/resourcesData.js';

export default function renderResources() {
    const resourcesContainer = document.getElementById('resources-content');

    const nav = document.getElementById("resources-nav");
    if (!nav) return;

    const categorias = [
        ...new Set(resourcesData.map(resource => resource.categoria))
    ];

    categorias.forEach(categoria => {
        const enlace = document.createElement("a");
        enlace.href = `#${createCategoryId(categoria)}`;
        enlace.textContent = categoria;
        enlace.dataset.categoria = categoria;
        nav.appendChild(enlace);
    });

    function mostrarCategoria(categoria) {
        const recursosFiltrados = resourcesData.filter(
            resource => resource.categoria === categoria
        );

        resourcesContainer.innerHTML = `
            <div class="card-container resources-container">
                ${recursosFiltrados.map(resource => `
                    <a class="card-content resource-card-link" 
                    href="${resource.link}" target="_blank" 
                    rel="noopener noreferrer">
                        <h2>${resource.titulo}</h2>
                        <p>${resource.descripcion}</p>
                    </a>
                `).join("")}
            </div>
        `;
        nav.querySelectorAll("a").forEach(enlace => {
            const estaActiva = enlace.dataset.categoria === categoria;

            enlace.classList.toggle("is-active", estaActiva);

            if (estaActiva) {
                enlace.setAttribute("aria-current", "true");
            } else {
                enlace.removeAttribute("aria-current");
            }
        });
    }

    nav.addEventListener("click", event => {
        const enlace = event.target.closest("a");

        if (!enlace) return;

        event.preventDefault();
        mostrarCategoria(enlace.dataset.categoria);
    });

    mostrarCategoria(categorias[0]);

}

function createCategoryId(categoria) {
    return categoria
        .normalize("NFD")
        .replace(/[\u0300-\u036f]/g, "")
        .replace(/&/g, "and")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-|-$/g, "");
}
