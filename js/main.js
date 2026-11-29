import { header, footer, cheatsheets } from './templates/templates.js';

import darkMode from './utils/darkmode.js';
import { markCurrentPage, alternarMenu } from './utils/utils.js';
import renderSkills from './utils/renderSkills.js';
import renderCheatsheet from './utils/renderCheatsheets.js';
import renderResources from './utils/renderResources.js';

const headerContainer = document.getElementById('header');
const footerContainer = document.getElementById('footer-container');

//Dibujo de header y footer
headerContainer.innerHTML = header;
footerContainer.innerHTML = footer;

const cheatsheetsContainer = document.getElementById('cheatsheets-container');
const page = document.body.dataset.cheatsheet;
const resourcesContainer = document.getElementById('resources-content');
const btnDarkMode = document.querySelector('#dark-mode-btn');
const hamburger = document.getElementById('hamburger');

//Dibujo pagina recursos
if (resourcesContainer) {
  renderResources();
}

//Dibujo seccion de cheatsheet
if (cheatsheetsContainer) {
  cheatsheetsContainer.innerHTML = cheatsheets;
}

//Llamo funcion para dibujar diferentes paginas de cheatsheets
if (page) {
  renderCheatsheet(page);
}

//Dibujo seccion skills
renderSkills();

// Marco pagina seleccionada
markCurrentPage();

// Llamo funcion para establecer tema
darkMode(btnDarkMode);

//Escucho boton para abrir menu desplegable
hamburger.addEventListener('click', () => alternarMenu(hamburger));
