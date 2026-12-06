// Skills from Day 1 — rendered into the page by JS
const skills = ["JavaScript", "HTML", "CSS", "TypeScript", "MongoDB"];

const list = document.querySelector("#skills");
for (const skill of skills) {
  const li = document.createElement("li");
  li.textContent = skill;
  list.appendChild(li);
}

// The hello button reacts to clicks
const helloBtn = document.querySelector("#helloBtn");
helloBtn.addEventListener("click", () => {
  document.querySelector("#helloMsg").textContent =
    "Thanks for visiting my page!";
});
