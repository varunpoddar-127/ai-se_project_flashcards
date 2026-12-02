import { decks, getDeckByID } from "./decks.js";
import { stringToHex, hexToString, removeColorClasses } from "./colors.js";
import { renderCarouselView } from "./carousel.js";

const homeSection = document.querySelector("#home");
const carouselSection = document.querySelector("#carousel");
const notFoundSection = document.querySelector("#not-found");
const mainEl = document.querySelector(".page__main-content");

function renderHomeView() {
  homeSection.style.display = "block";
  carouselSection.style.display = "none";
  notFoundSection.style.display = "none";

  const deckTemplateEl = document.querySelector("#deck-template");
  const deckContainerEl = document.querySelector(".gallery__list");
  deckContainerEl.innerHTML = "";

  function createDeckEl(item) {
    //clone template, customize it with content and return the complete element block

    const cloneEl = deckTemplateEl.content.querySelector("li").cloneNode(true);
    const titleEl = (cloneEl.querySelector(".card__title").textContent =
      item.name);

    const colorEl = `card_color_${hexToString(item.color)}`;
    cloneEl.classList.add(colorEl);

    const countEl = (cloneEl.querySelector(".card__count").textContent =
      `${item.cards.length} Cards`);

    const linkEl = cloneEl.querySelector(".card__link");
    linkEl.href = `#carousel/${item.id}`;

    const deleteBtn = cloneEl.querySelector(".card__delete-btn");
    deleteBtn.addEventListener("click", () => {
      cloneEl.remove();
    });

    return cloneEl;
  }

  function renderDeckEl(item) {
    //create deck element and prepend it to deck list element
    const deckEl = createDeckEl(item);
    deckContainerEl.prepend(deckEl);
  }

  //loop through each deck set from imported decks data
  decks.forEach(renderDeckEl);
  mainEl.classList.remove("page__main-content_location_carousel");
}

function renderNotFoundView() {
  homeSection.style.display = "none";
  carouselSection.style.display = "none";
  mainEl.classList.remove("page__main-content_location_carousel");
  notFoundSection.style.display = "block";
}

/**
 * Main router function that handles hash changes.
 * Reads the current hash and renders the appropriate view.
 */
function router() {
  const hash = window.location.hash.slice(1) || "home";

  if (hash === "home" || hash === "") {
    renderHomeView();
  } else if (hash.startsWith("carousel/")) {
    //to render carousel
    renderCarouselView(getDeckByID(hash.split("/", 2)[1]));

    //for added space
    mainEl.classList.add(".page__main-content_location_carousel");

    //to show view
    homeSection.style.display = "none";
    carouselSection.style.display = "flex";
    notFoundSection.style.display = "none";
  } else {
    renderNotFoundView();
  }
}

window.addEventListener("DOMContentLoaded", router);
window.addEventListener("hashchange", router);
