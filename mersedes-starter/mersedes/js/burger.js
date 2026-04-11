const burger = document.querySelector(".humburger-menu");
const menu = document.querySelector(".menu");
const menuLinks = document.querySelectorAll(".menu a");

const toggleMenu = () => {
  menu.classList.toggle("menu-active");
  burger.classList.toggle("humburger-menu-active");
};

burger.addEventListener("click", () => {
  toggleMenu();
});

menuLinks.forEach((link) => {
  link.addEventListener("click", () => {
    if (menu.classList.contains("menu-active")) {
      toggleMenu();
    }
  });
});
