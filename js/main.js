import { header, footer, cheatsheets } from './templates/templates.js';

import darkMode from './utils/darkmode.js';
import { markCurrentPage, alternarMenu } from './utils/utils.js';
import renderSkills from './utils/renderSkills.js';
import renderCheatsheet from './utils/renderCheatsheets.js';

const headerContainer = document.getElementById('header');
headerContainer.innerHTML = header;

const footerContainer = document.getElementById('footer-container');
footerContainer.innerHTML = footer;
const cheatsheetsContainer = document.getElementById('cheatsheets-container');
const page = document.body.dataset.cheatsheet;
if (cheatsheetsContainer) {
  cheatsheetsContainer.innerHTML = cheatsheets;
}
if(page) {
  renderCheatsheet(page);
}
markCurrentPage();

renderSkills();


const btnDarkMode = document.querySelector('#dark-mode-btn');
const hamburger = document.getElementById('hamburger');

darkMode(btnDarkMode)
hamburger.addEventListener('click', () => alternarMenu(hamburger));
