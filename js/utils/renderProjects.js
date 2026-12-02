import projectsData from "../data/projectsData.js";

export default function renderProjects() {
    const projectContainer = document.querySelector('#projects-container');

    if (projectContainer) {
        const cardsHTML = projectsData.map(project => `
        <article class="skill-card">
        <div class="title-logo-project">
            <h3>${project.title}</h3>
            <img class="cat-pop-logo" src="${project.logo}">
        </div>
          <span>${project.status}</span>
          <p>${project.description}</p>
          <div class="skill-topics">
            ${project.topics.map(topic => `
              <span class="skill-chip">${topic}</span>
            `).join('')}
          </div>
          <a class="btn btn-primary" target="_blank" href="${project.link}">Ver en Github</a>
        </article>
      `).join('');
        projectContainer.innerHTML = cardsHTML;
    }
}