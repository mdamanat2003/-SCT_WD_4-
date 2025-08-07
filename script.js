const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const list = document.getElementById("task-list");
const deleteAllBtn = document.getElementById("delete-all");

form.addEventListener("submit", (e) => {
  e.preventDefault();
  const task = input.value.trim();
  if (task === "") return;

  const li = document.createElement("li");
  li.innerHTML = `
    <span>${task}</span>
    <div class="actions">
      <button class="edit-btn">✏️</button>
      <button class="delete-btn">🗑️</button>
    </div>
  `;

  li.querySelector(".edit-btn").onclick = () => {
    const newTask = prompt("Edit your task:", task);
    if (newTask) li.querySelector("span").textContent = newTask;
  };

  li.querySelector(".delete-btn").onclick = () => {
    li.remove();
  };

  list.appendChild(li);
  input.value = "";
});

deleteAllBtn.onclick = () => {
  list.innerHTML = "";
};

// Live Clock & Date
function updateClock() {
  const now = new Date();
  document.getElementById("time").textContent = now.toLocaleTimeString();
  document.getElementById("date").textContent = now.toLocaleDateString('en-US', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  });
}
setInterval(updateClock, 1000);
updateClock();