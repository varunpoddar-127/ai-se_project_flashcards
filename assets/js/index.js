import { decks, getDeckByID } from "./decks.js";
import { hexToString } from "./colors.js";
import { renderCarouselView } from "./carousel.js";
import { renderDeckView } from "./deck-view.js";

const homeSection = document.querySelector("#home");
const deckViewSection = document.querySelector("#deck-view");
const carouselSection = document.querySelector("#carousel");
const notFoundSection = document.querySelector("#not-found");
const mainEl = document.querySelector(".page__main-content");
const pageEl = document.querySelector(".page");

function showOnlySection(section, display = "block") {
  [homeSection, deckViewSection, carouselSection, notFoundSection].forEach(
    (view) => {
      view.style.display = "none";
    },
  );
  section.style.display = display;
}

function renderHomeView() {
  showOnlySection(homeSection);
  pageEl.classList.remove("page_no-mobile-bar");

  const deckTemplateEl = document.querySelector("#deck-template");
  const deckContainerEl = homeSection.querySelector(".gallery__list");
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
    linkEl.href = `#deck/${item.id}`;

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
  showOnlySection(notFoundSection);
  pageEl.classList.add("page_no-mobile-bar");
  mainEl.classList.remove("page__main-content_location_carousel");
}

/**
 * Main router function that handles hash changes.
 * Reads the current hash and renders the appropriate view.
 */
function router() {
  const hash = window.location.hash.slice(1) || "home";

  if (hash === "home" || hash === "") {
    renderHomeView();
  } else if (hash.startsWith("deck/")) {
    const deck = getDeckByID(hash.split("/", 2)[1]);
    if (!deck) {
      renderNotFoundView();
      return;
    }

    renderDeckView(deck);
    showOnlySection(deckViewSection);
    mainEl.classList.remove("page__main-content_location_carousel");
  } else if (hash.startsWith("carousel/")) {
    const deck = getDeckByID(hash.split("/", 2)[1]);
    if (!deck) {
      renderNotFoundView();
      return;
    }

    renderCarouselView(deck);
    showOnlySection(carouselSection, "flex");
    mainEl.classList.add("page__main-content_location_carousel");
  } else {
    renderNotFoundView();
  }
}

window.addEventListener("DOMContentLoaded", router);
window.addEventListener("hashchange", router);
