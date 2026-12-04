(function () {
  const mascotMount = document.querySelector("[data-byeollu-mount]");
  const components = window.StarMapComponents;

  if (mascotMount && components && components.createByeolluPlaceholder) {
    mascotMount.append(components.createByeolluPlaceholder());
  }

  const menuButton = document.querySelector(".menu-toggle");
  const navLinks = document.querySelector("#primary-navigation");

  if (menuButton && navLinks) {
    menuButton.addEventListener("click", function () {
      const isExpanded = menuButton.getAttribute("aria-expanded") === "true";
      menuButton.setAttribute("aria-expanded", String(!isExpanded));
      navLinks.classList.toggle("is-open", !isExpanded);
    });

    navLinks.addEventListener("click", function (event) {
      if (event.target.closest("a")) {
        menuButton.setAttribute("aria-expanded", "false");
        navLinks.classList.remove("is-open");
      }
    });
  }
})();
