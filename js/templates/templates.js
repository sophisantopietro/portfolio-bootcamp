export const header = `
    <div class="header-container">
      <a class="logo logo-main-page" href="index.html">SS</a>
    
      <nav class="nav-list">
        <a href="about.html">About</a>
        <a href="index.html#skills">Skills</a>
        <a href="index.html#cheatsheets">Cheatsheets</a>
        <a href="resources.html">Recursos</a>
        <a class="nav-cta" href="contact.html">Contacto</a>
        <div id="weather-widget" class="weather-widget">
          <img id="weather-icon" src="" alt="">
          <div class="weather-info">
            <span id="weather-temp"></span>
            <span id="weather-location"></span>
          </div>
        </div>
      </nav>
      <div class="header-buttons">
        <button id="dark-mode-btn" class="dark-mode-btn" aria-label="Botón de modo oscuro" aria-pressed="false">
          <i id="dark-mode-icon" class="bi bi-moon-stars"></i>
        </button>
        <button class="hamburger" id="hamburger" aria-label="Menú de navegación" aria-expanded="false">
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </div>
`;


export const footer = `<div class="footer-content">
      <div class="buttons-footer">
        <a href="https://github.com/sophisantopietro">Github</a>
        <a href="https://www.linkedin.com/in/sophia-santopietro-72621a167/">LinkedIn</a>
        <a href="contact.html">Contacto</a>
      </div>
      <p>Hecho con ❤ por Sophi</p>
      <div class="copy-right">
        &copy; 2026 Sophia Santopietro - Bootcamp The Bridge
      </div>
    </div>`;


export const cheatsheets = `<a href="cheatsheet-html.html" target="_blank" class="skill-card cheatsheet" data-category="html">
    <div class="skill-card-header">
      <h3>HTML5</h3>
    </div>
    <div class="skill-card-body">
      <p>Guía rápida de los elementos HTML más utilizados.</p>
    </div>
  </a>
  <a href="cheatsheet-css.html" target="_blank" class="skill-card cheatsheet" data-category="css">
    <div class="skill-card-header">
      <h3>CSS3</h3>
    </div>
    <div class="skill-card-body">
      <p>Guía rápida de las propiedades CSS más utilizadas.</p>
    </div>
  </a>
  <a href="cheatsheet-js.html" target="_blank" class="skill-card cheatsheet" data-category="javascript">
    <div class="skill-card-header">
      <h3>JavaScript</h3>
    </div>
    <div class="skill-card-body">
      <p>Guía rápida de conceptos fundamentales de JavaScript.</p>
    </div>
  </a>
  `;