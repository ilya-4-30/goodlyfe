const swiper = new Swiper('.swiper', {
  direction: 'horizontal',
  loop: true,
  speed: 1500,

  autoplay: {
   delay: 3000,
 },

  pagination: {
    el: '.swiper-pagination',
  },
});

// Бургер меню

const menu = document.querySelector('.header__menu');

menu.addEventListener('click', () => {
  const list = document.querySelector('.header__list');
  const menuItems = document.querySelectorAll('.header__menu-item');

  menuItems.forEach((item) => {
    item.classList.toggle('header__menu-item--active');
  })
  list.classList.toggle('header__list--active');
  document.body.classList.toggle('body');
})