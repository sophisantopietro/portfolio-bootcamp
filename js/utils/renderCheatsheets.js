import cheatsheetsData from "../data/cheatsheetData.js";

export default function renderCheatsheet(page) {
    // Busco los datos de esa página
    const data = cheatsheetsData[page];


    // Selecciono los contenedores del HTML
    const title = document.getElementById("cheatsheet-title");
    const description = document.getElementById("cheatsheet-description");
    const nav = document.getElementById("cheatsheet-nav");
    const content = document.getElementById("cheatsheet-content");
    if (!data || !content) return;

    // Renderizo titulo y descripción
    title.textContent = data.title;
    description.textContent = data.description;

    // Renderizar el nav
    nav.innerHTML = data.categories.map(category => `
    <a href="#${category.id}">
        ${category.label}
    </a>
  `).join("");

    // Renderizo las secciones y sus tarjetas
    content.innerHTML = data.categories.map(category => `
    <section id="${category.id}" class="cheatsheet-section">
      <h2>${category.label}</h2>

      ${category.cards.map(card => `
        <article class="cheatsheet-card">
        ${card.title ? `<h3>${card.title}</h3>` : ""}
        ${card.description ? `<p>${card.description}</p>` : ""}
          ${card.code ? `<pre><code>${escapeHTML(card.code)}</code></pre>` : ""}
          <ul>
            ${category.notes ? category.notes.map(note => `
              <li>${note}</li>
            `).join("") : ""}
          </ul>
        </article>
      `).join("")}

    </section>
  `).join("");
}

// Evito que el código de los ejemplos se interprete como HTML
function escapeHTML(text) {
    return text.replace(/[&<>"']/g, character => ({
        "&": "&amp;",
        "<": "&lt;",
        ">": "&gt;",
        '"': "&quot;",
        "'": "&#039;"
    })[character]);
}

