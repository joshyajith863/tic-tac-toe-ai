# Tic-Tac-Toe vs AI

Classic tic-tac-toe against a computer opponent, from a casual Easy mode to an unbeatable Hard mode that uses minimax.

## How to play

- Click a square to place your X.
- Choose Easy, Medium or Hard. Hard never loses.
- The score is kept until you reload the page.

## Run it

Open `index.html` in any browser. There's nothing to install and no build step.

To play it online, turn on GitHub Pages for this repo (**Settings → Pages → Deploy from a branch → `main`**). It will be at `https://<your-username>.github.io/tic-tac-toe-ai/`.

## How it works

Hard mode uses the minimax algorithm: it tries every possible rest-of-game and picks the move with the best guaranteed result, preferring quicker wins. Easy plays randomly and Medium mixes random and perfect moves.

## Files

- `index.html`: page layout
- `style.css`: shared colors and buttons
- `game.js`: all the game logic
