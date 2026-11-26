export function markCurrentPage() {
  const currentPage = location.pathname.split("/").pop() || "index.html";
  const links = document.querySelectorAll(".nav-list a");

  links.forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.setAttribute("aria-current", "page");
    }
  });
}

export function alternarMenu(hamburger) {
  const navList = document.querySelector('.nav-list');
  const abierto = navList.classList.toggle('abierto');

  hamburger.setAttribute('aria-expanded', abierto);
}