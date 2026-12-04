# Flashcard App

A browser-based flashcard app for exploring software engineering topics and
practicing with question-and-answer cards.

## Features

### Deck View

- Browse color-coded decks and see how many cards each contains.
- Open a deck to review its cards and flip individual cards to reveal answers.
- Remove cards from a deck.

### Practice View

- Practice a deck in a focused, one-card-at-a-time carousel.
- Flip between questions and answers, and navigate to the previous or next card.
- See your current position in the deck; navigation controls are disabled at
  the beginning and end.

### Topics

Preloaded decks cover HTML and semantic markup, CSS fundamentals, the box model
and Flexbox, JavaScript fundamentals, functions, arrays and the DOM, Git,
developer tools, and general web technology terms.

### Responsive Design

The deck library and deck views adapt to smaller screens with a single-column
card layout and mobile actions. The practice carousel also rearranges its card
and controls for mobile screens.

## Technologies

- HTML
- CSS
- JavaScript

## Deployed Site

Visit the [Flashcard App](https://varunpoddar-127.github.io/ai-se_project_flashcards).

## Overview Transcript

**Introduction:** The Flashcard App is a browser-based tool for exploring software engineering topics and practicing with question-and-answer cards.

### How we built it in three steps

1. **Organized content into topic decks.** The home view lists decks with card counts, and each deck opens to its cards, making it easy to choose a topic to study.
2. **Added a Practice view.** A carousel lets learners flip cards, navigate through a deck, and track their position for focused, self-paced practice.
3. **Made the layout responsive.** CSS Grid arranges the carousel and its controls on desktop, then reflows them for smaller screens. Mobile button styles keep key actions accessible without crowding the cards.

### Key Challenge was Building a Responsive Layout

#### 1. Applying a Grid Structure

We define the carousel with named grid areas, placing navigation buttons around the card on desktop. At `max-width: 600px`, we override the areas so the card spans the top row and all three controls sit below it. Technically, `.carousel__grid` uses `grid-template-areas` and `minmax()` for its base tracks, while the media query replaces them with a flexible `1fr` center track.

#### 2. Aligning Expected Button Behaviors

On mobile, shared CSS fixes the buttons near the bottom, while view-specific rules make **New Deck** nearly full-width and place **New Card** and **Practice** side by side. The Practice button keeps its existing navigation behavior; only its appearance and position change. Technically, a grouped selector provides shared positioning, and more specific BEM/ID selectors use `calc()` and left/right offsets to set each button’s width and placement.

### Use of AI

I coded with AI when updating the routing functions for different sections, adjusting the borders and colors, and preparing the readme and video transcripts.

### Possible Improvements

- Save deck and card changes between visits.
- Implement the New Deck and New Card actions, with optional topic search or filtering.
