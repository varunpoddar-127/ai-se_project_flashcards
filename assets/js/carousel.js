import { hexToString, removeColorClasses } from "./colors.js";

function renderCarouselView(deck) {
  const pageEl = document.querySelector(".page");
  pageEl.classList.add("page_no-mobile-bar");

  let currentIndex = 0;
  let showingQuestion = true;

  const carouselEl = document.querySelector(".carousel");
  const leftBtn = carouselEl.querySelector(".carousel__btn_type_left");
  const rightBtn = carouselEl.querySelector(".carousel__btn_type_right");

  const titleEl = document.querySelector(".carousel__title");
  const cardEl = document.querySelector(".carousel__card");
  const cardTextEl = document.querySelector(".carousel__card-text");
  const flipBtn = document.querySelector(".carousel__btn_type_flip");

  //const carouselImageEl = carouselEl.querySelector(".carousel__image");

  //clear then set colors
  removeColorClasses(cardEl);
  cardEl.classList.add(`carousel__card_color_${hexToString(deck.color)}`);
  cardTextEl.classList.remove("carousel__card-text_type_answer");

  function disableButton(buttonEl) {
    buttonEl.classList.add("carousel__btn_disabled");
    buttonEl.disabled = true;
  }
  function enableButton(buttonEl) {
    buttonEl.classList.remove("carousel__btn_disabled");
    buttonEl.removeAttribute("disabled");
  }

  function updateArrows() {
    if (deck.cards.length === 0) {
      disableButton(leftBtn);
      disableButton(rightBtn);
      disableButton(flipBtn);
      return;
    }

    enableButton(flipBtn);

    if (currentIndex === 0) {
      disableButton(leftBtn);
    } else {
      enableButton(leftBtn);
    }

    if (currentIndex === deck.cards.length - 1) {
      disableButton(rightBtn);
    } else {
      enableButton(rightBtn);
    }
  }

  function updateDisplay() {
    if (deck.cards.length === 0) {
      titleEl.textContent = `${deck.name} · 0/0`;
      cardTextEl.textContent = "No cards in this deck.";
      updateArrows();
      return;
    }

    const currentCard = deck.cards[currentIndex];
    if (showingQuestion == true) {
      cardTextEl.textContent = currentCard.question;
      cardTextEl.classList.remove("carousel__card-text_type_answer");
      cardEl.classList.remove("carousel__card_color_white");
    } else {
      cardTextEl.textContent = currentCard.answer;
      cardTextEl.classList.add("carousel__card-text_type_answer");
      cardEl.classList.add("carousel__card_color_white");
    }
    titleEl.textContent = `${deck.name} · ${currentIndex + 1}/${deck.cards.length}`;

    updateArrows();
  }

  rightBtn.onclick = () => {
    if (currentIndex < deck.cards.length - 1) {
      currentIndex++;
      showingQuestion = true;
      updateDisplay();
    }
  };

  leftBtn.onclick = () => {
    if (currentIndex > 0) {
      currentIndex--;
      showingQuestion = true;
      updateDisplay();
    }
  };

  flipBtn.onclick = () => {
    if (!showingQuestion) {
      showingQuestion = true;
    } else {
      showingQuestion = false;
    }
    updateDisplay();
  };

  updateDisplay();
}

export { renderCarouselView };
