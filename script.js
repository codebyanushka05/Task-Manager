let filter = "all";

function setFilter(type) {
  filter = type;
  renderTasks();
}

/* DARK MODE */
function toggleDarkMode() {
  document.body.classList.toggle("dark");

  let btn = document.getElementById("darkBtn");

  if (document.body.classList.contains("dark")) {
    btn.innerHTML = '<span class="material-symbols-outlined">light_mode</span>';
  } else {
    btn.innerHTML = '<span class="material-symbols-outlined">dark_mode</span>';
  }
}

/* TASK DATA */
let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

/* SAVE */
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
  renderTasks();
  updateCounter();
}

/* ADD */
function addTask() {
  let input = document.getElementById("taskInput");
  let text = input.value.trim();

  let time = document.getElementById("taskTime").value;
  let duration = document.getElementById("taskDuration").value.trim();
  let priority = document.getElementById("priority").value;

  if (text === "") return;

  tasks.push({
    id: Date.now(),
    text: text,
    done: false,
    time: time || "",
    duration: duration || "",
    priority: priority
  });

  input.value = "";
  document.getElementById("taskTime").value = "";
  document.getElementById("taskDuration").value = "";

  saveTasks();
}

/* EDIT */
function editTask(id) {
  let task = tasks.find(t => t.id === id);
  if (!task) return;

  let newText = prompt("Edit your task:", task.text);
  if (!newText || newText.trim() === "") return;

  task.text = newText.trim();
  saveTasks();
}

/* DELETE */
function deleteTask(id) {
  tasks = tasks.filter(task => task.id !== id);
  saveTasks();
}

/* TOGGLE DONE */
function toggleDone(id) {

  tasks = tasks.map(task => {

    if (task.id === id) {

      if (!task.done) {
        confetti({
          particleCount: 80,
          spread: 70
        });
      }

      return { ...task, done: !task.done };
    }

    return task;
  });

  saveTasks();
}

/* COUNTER */
function updateCounter() {
  let total = tasks.length;
  let completed = tasks.filter(t => t.done).length;

  document.getElementById("taskCounter").innerText =
    `${completed} completed / ${total} total`;
}

/* RENDER */
function renderTasks() {
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  tasks
    .filter(task => {
      if (filter === "active") return !task.done;
      if (filter === "completed") return task.done;
      return true;
    })
    .forEach(task => {

      let li = document.createElement("li");

      let left = document.createElement("div");
      left.style.display = "flex";
      left.style.gap = "10px";
      left.style.flex = "1";

      let checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.done;
      checkbox.onchange = () => toggleDone(task.id);

      let span = document.createElement("span");
      span.innerText = task.text;
      span.classList.add("task-text");

      if (task.done) span.classList.add("done");

      left.appendChild(checkbox);
      left.appendChild(span);

      let right = document.createElement("div");
      right.classList.add("task-actions");

      let editBtn = document.createElement("button");
      editBtn.innerHTML = '<span class="material-symbols-outlined">edit</span>';
      editBtn.onclick = () => editTask(task.id);

      let delBtn = document.createElement("button");
      delBtn.innerHTML = '<span class="material-symbols-outlined">delete</span>';
      delBtn.onclick = () => deleteTask(task.id);

      right.appendChild(editBtn);
      right.appendChild(delBtn);

      /* PRIORITY */
      if (task.priority === "high") li.style.borderLeft = "5px solid #ff4d6d";
      if (task.priority === "medium") li.style.borderLeft = "5px solid #ffd166";
      if (task.priority === "low") li.style.borderLeft = "5px solid #06d6a0";

      li.appendChild(left);
      li.appendChild(right);

      /* OVERDUE */
      if (task.time && new Date(task.time) < new Date() && !task.done) {
        li.style.border = "2px solid #ff4d6d";
      }

      list.appendChild(li);
    });
}

/* INIT */
renderTasks();
updateCounter();