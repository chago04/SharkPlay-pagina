const filters = [...document.querySelectorAll('.filter')];
const products = [...document.querySelectorAll('.product-card')];
const menuToggle = document.querySelector('.menu-toggle');
const nav = document.querySelector('.main-nav');

filters.forEach((button) => {
  button.addEventListener('click', () => {
    filters.forEach((item) => item.classList.toggle('active', item === button));
    const category = button.dataset.filter;
    products.forEach((card) => {
      card.hidden = category !== 'todos' && card.dataset.category !== category;
    });
  });
});

document.querySelectorAll('[data-filter-link]').forEach((link) => {
  link.addEventListener('click', () => {
    const filter = filters.find((button) => button.dataset.filter === link.dataset.filterLink);
    filter?.click();
  });
});

document.querySelectorAll('[data-model]').forEach((button) => {
  button.addEventListener('click', () => {
    const model = button.dataset.model;
    const message = encodeURIComponent(`Hola Shark Play, me interesa el modelo ${model}. ¿Me pueden compartir su ficha técnica y disponibilidad?`);
    window.open(`https://wa.me/524771244006?text=${message}`, '_blank', 'noopener,noreferrer');
  });
});

menuToggle.addEventListener('click', () => {
  const isOpen = nav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
});
nav.querySelectorAll('a').forEach((link) => link.addEventListener('click', () => {
  nav.classList.remove('open');
  menuToggle.setAttribute('aria-expanded', 'false');
}));

document.querySelector('#year').textContent = new Date().getFullYear();
