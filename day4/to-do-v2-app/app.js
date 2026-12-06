const input = document.querySelector("#taskInput");
const addBtn = document.querySelector("#addBtn");
const list = document.querySelector("#taskList");
const emptyMsg = document.querySelector("#emptyMsg");

function updateEmptyMsg() {
  emptyMsg.style.display = list.children.length === 0 ? "block" : "none";
}

function addTask() {
  const text = input.value.trim();
  if (text === "") return;

  const li = document.createElement("li");

  const tick = document.createElement("input");
  tick.type = "checkbox";
  tick.addEventListener("change", () => {
    li.classList.toggle("done", tick.checked);
  });

  const label = document.createElement("span");
  label.textContent = text;

  const del = document.createElement("button");
  del.type = "button";
  del.textContent = "Delete";
  del.className = "deleteBtn";
  del.addEventListener("click", () => {
    li.remove();
    updateEmptyMsg();
  });

  li.appendChild(tick);
  li.appendChild(label);
  li.appendChild(del);
  list.appendChild(li);

  input.value = "";
  input.focus();
  updateEmptyMsg();
}

addBtn.addEventListener("click", addTask);
input.addEventListener("keydown", (event) => {
  if (event.key === "Enter") addTask();
});
updateEmptyMsg();
