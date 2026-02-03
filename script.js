const input = document.getElementById("taskInput");
const list = document.getElementById("taskList");
const counter = document.getElementById("counter");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// Load tasks on start
tasks.forEach(task => createTask(task.text, task.completed));

function addTask() {
  if (input.value.trim() === "") return;

  const taskObj = {
    text: input.value,
    completed: false
  };

  tasks.push(taskObj);
  saveTasks();
  createTask(taskObj.text, false);

  input.value = "";
}

function createTask(text, completed) {
  const li = document.createElement("li");

  const span = document.createElement("span");
  span.textContent = text;

  if (completed) li.classList.add("completed");

  span.onclick = () => {
    li.classList.toggle("completed");
    updateStatus(text);
  };

  const del = document.createElement("span");
  del.textContent = "❌";
  del.className = "delete";
  del.onclick = () => deleteTask(li, text);

  li.append(span, del);
  list.appendChild(li);

  updateCounter();
}

function deleteTask(li, text) {
  li.remove();
  tasks = tasks.filter(t => t.text !== text);
  saveTasks();
  updateCounter();
}

function updateStatus(text) {
  tasks.forEach(t => {
    if (t.text === text) t.completed = !t.completed;
  });
  saveTasks();
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function updateCounter() {
  counter.textContent = `${tasks.length} tasks`;
}

function filterTasks(type) {
  const items = document.querySelectorAll("#taskList li");

  items.forEach(li => {
    const completed = li.classList.contains("completed");

    if (type === "all") {
      li.style.display = "flex";
    }
    else if (type === "active") {
      li.style.display = completed ? "none" : "flex";
    }
    else if (type === "completed") {
      li.style.display = completed ? "flex" : "none";
    }
  });
}