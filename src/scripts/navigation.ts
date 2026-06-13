import { Menu, isSmallScreen } from "./menu.js";

(() => {
  let lastPageY = window.scrollY;
  let currentPageY = lastPageY;
  const mainMenu = document.getElementById("main-menu") as HTMLAnchorElement;
  const menu = new Menu(mainMenu);

  function determineScrollDirection() {
    if (currentPageY > lastPageY) {
      menu.close();
    } else {
      menu.open();
    }
  }

  window.addEventListener("scroll", async () => {
    if (await isSmallScreen()) {
      return;
    }

    lastPageY = currentPageY;
    currentPageY = window.scrollY;

    window.requestAnimationFrame(function () {
      if (currentPageY > 250) {
        determineScrollDirection();
      } else {
        menu.attach();
      }
    });
  });

  const toggleButtons = document.getElementsByClassName("toggle-menu-visibility");

  Array.from(toggleButtons).forEach(function (button) {
    button.addEventListener("click", function () {
      menu.toggle();
    });
  });
})();