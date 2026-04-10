const linksHead = document.querySelectorAll(".menu-list__link");
const mainScroll = document.querySelector(".main-scroll");

const newArray = [...linksHead, mainScroll].filter((el) => el);

newArray.forEach((link) => {
  link.addEventListener("click", (event) => {
    const href = event.currentTarget.getAttribute("href");

    if (href && href.startsWith("#")) {
      event.preventDefault();

      const ID = href.substring(1);
      const targetElement = document.getElementById(ID);

      if (targetElement) {
        targetElement.scrollIntoView({
          behavior: "smooth",
          block: "start",
        });
      }
    }
  });
});
