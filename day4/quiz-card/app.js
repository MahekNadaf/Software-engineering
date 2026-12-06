const cards = [
  {
    q: "What does DOM stand for?",
    a: "Document Object Model — the browser's live object version of your HTML.",
  },
  {
    q: "Which method finds the first element matching a selector?",
    a: "document.querySelector()",
  },
  {
    q: "Which property changes what an element says?",
    a: "textContent",
  },
];

let index = 0;
const question = document.querySelector("#question");
const answer = document.querySelector("#answer");
const counter = document.querySelector("#counter");

function showCard() {
  question.textContent = cards[index].q;
  answer.textContent = "";
  counter.textContent = "Card " + (index + 1) + " of " + cards.length;
}

document.querySelector("#revealBtn").addEventListener("click", () => {
  answer.textContent = cards[index].a;
});

document.querySelector("#nextBtn").addEventListener("click", () => {
  index = (index + 1) % cards.length;
  showCard();
});

showCard();
