(function () {
  function createByeolluPlaceholder() {
    const figure = document.createElement("figure");
    figure.className = "byeollu-placeholder";
    figure.dataset.imagePath = "assets/images/byeollu/byeollu-main.webp";
    figure.setAttribute("aria-label", "별루 캐릭터 이미지 자리");

    const star = document.createElement("span");
    star.className = "placeholder-star";
    star.setAttribute("aria-hidden", "true");
    star.textContent = "✦";

    const title = document.createElement("figcaption");
    title.className = "placeholder-title";
    title.textContent = "별루";

    const caption = document.createElement("p");
    caption.className = "placeholder-caption";
    caption.textContent = "캐릭터 이미지 준비 중";

    const path = document.createElement("span");
    path.className = "placeholder-path";
    path.textContent = figure.dataset.imagePath;

    figure.append(star, title, caption, path);
    return figure;
  }

  window.StarMapComponents = window.StarMapComponents || {};
  window.StarMapComponents.createByeolluPlaceholder = createByeolluPlaceholder;
})();
