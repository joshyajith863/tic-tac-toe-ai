"use strict";
const LINES = [[0,1,2],[3,4,5],[6,7,8],[0,3,6],[1,4,7],[2,5,8],[0,4,8],[2,4,6]];
const $ = id => document.getElementById(id);
const score = { X: 0, O: 0, draw: 0 };
let board, over;

function winner(b) {
  for (const line of LINES) {
    const [a, c, d] = line;
    if (b[a] && b[a] === b[c] && b[a] === b[d]) return { who: b[a], line };
  }
  return b.every(Boolean) ? { who: "draw", line: [] } : null;
}

// Score from O's point of view: +10 win, -10 loss, 0 draw; faster wins score higher.
function minimax(b, turn, depth = 0) {
  const w = winner(b);
  if (w) return { score: w.who === "O" ? 10 - depth : w.who === "X" ? depth - 10 : 0 };
  let best = { score: turn === "O" ? -Infinity : Infinity, move: -1 };
  for (let i = 0; i < 9; i++) {
    if (b[i]) continue;
    b[i] = turn;
    const { score } = minimax(b, turn === "O" ? "X" : "O", depth + 1);
    b[i] = null;
    if (turn === "O" ? score > best.score : score < best.score) best = { score, move: i };
  }
  return best;
}

function aiMove(b, level) {
  const free = b.map((v, i) => (v ? -1 : i)).filter(i => i >= 0);
  const random = () => free[Math.floor(Math.random() * free.length)];
  if (level === "easy") return random();
  if (level === "medium" && Math.random() < 0.4) return random();
  return minimax(b.slice(), "O").move;
}

function render(highlight = []) {
  $("board").replaceChildren(...board.map((v, i) => {
    const cell = document.createElement("button");
    cell.className = "cell" + (v ? " " + v.toLowerCase() : "") + (highlight.includes(i) ? " win" : "");
    cell.textContent = v || "";
    cell.setAttribute("aria-label", v ? `Square ${i + 1}: ${v}` : `Square ${i + 1}: empty`);
    cell.disabled = over || !!v;
    cell.onclick = () => play(i);
    return cell;
  }));
  $("sx").textContent = score.X; $("so").textContent = score.O; $("sd").textContent = score.draw;
}

function finish(w) {
  over = true;
  score[w.who === "draw" ? "draw" : w.who]++;
  $("msg").textContent = w.who === "X" ? "You win!" : w.who === "O" ? "The computer wins." : "It's a draw.";
  render(w.line);
}

function play(i) {
  if (over || board[i]) return;
  board[i] = "X";
  let w = winner(board);
  if (w) return finish(w);
  board[aiMove(board, $("level").value)] = "O";
  w = winner(board);
  if (w) return finish(w);
  render();
}

function newGame() {
  board = Array(9).fill(null);
  over = false;
  $("msg").textContent = "Your move.";
  render();
}

$("restart").onclick = newGame;
$("level").onchange = newGame;
newGame();
