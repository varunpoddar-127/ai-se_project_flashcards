import { hexToString } from "./colors.js";

function renderDeckView(deck) {
  const pageEl = document.querySelector(".page");
  const deckViewSection = document.querySelector("#deck-view");
  const titleEl = deckViewSection.querySelector(".gallery__title");
  const cardListEl = deckViewSection.querySelector(".gallery__list");
  const cardTemplateEl = document.querySelector("#card-template");
  const practiceBtn = deckViewSection.querySelector(".gallery__practice-btn");

  pageEl.classList.remove("page_no-mobile-bar");
  titleEl.textContent = deck.name;
  cardListEl.innerHTML = "";

  deck.cards.forEach((card) => {
    const cardEl = cardTemplateEl.content.querySelector("li").cloneNode(true);
    const cardTitleEl = cardEl.querySelector(".card__title");
    const flipBtn = cardEl.querySelector(".card__flip-btn");
    const deleteBtn = cardEl.querySelector(".card__delete-btn");
    let showingAnswer = false;

    cardEl.classList.add(`card_color_${hexToString(deck.color)}`);
    cardTitleEl.textContent = card.question;

    flipBtn.addEventListener("click", () => {
      showingAnswer = !showingAnswer;
      cardTitleEl.textContent = showingAnswer ? card.answer : card.question;
      cardEl.classList.toggle("card_color_white", showingAnswer);
    });

    deleteBtn.addEventListener("click", () => {
      const cardIndex = deck.cards.indexOf(card);
      if (cardIndex !== -1) {
        deck.cards.splice(cardIndex, 1);
      }
      cardEl.remove();
    });

    cardListEl.append(cardEl);
  });

  practiceBtn.onclick = () => {
    window.location.hash = `carousel/${deck.id}`;
  };
}

export { renderDeckView };
