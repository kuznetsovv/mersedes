const tabsHandlerElems = document.querySelectorAll("[data-tabs-handler]");
const tabsContentsElems = document.querySelectorAll("[data-tabs-field]");

for (const btn of tabsHandlerElems) {
  btn.addEventListener("click", () => {
    tabsHandlerElems.forEach((item) => {
      item.classList.remove("design-list__item_active");
    });
    btn.classList.add("design-list__item_active");

    tabsContentsElems.forEach((content) => {
      if (content.dataset.tabsField === btn.dataset.tabsHandler) {
        content.classList.remove("hidden");
      } else {
        content.classList.add("hidden");
      }
    });
  });
}
