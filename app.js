const taskInput = document.getElementById("taskInput");
const taskDate = document.getElementById("taskDate");
const taskPriority = document.getElementById("taskPriority");
const taskCategory = document.getElementById("taskCategory");
const addTaskBtn = document.getElementById("addTaskBtn");
const clearAllBtn = document.getElementById("clearAllBtn");
const clearCompletedBtn = document.getElementById("clearCompletedBtn");
const searchTask = document.getElementById("searchTask");
const filterCategory = document.getElementById("filterCategory");
const filterPriority = document.getElementById("filterPriority");
const taskList = document.getElementById("taskList");
const taskCount = document.getElementById("taskCount");
const toast = document.getElementById("toast");
const toggleTheme = document.getElementById("toggleTheme");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let darkMode = localStorage.getItem("darkMode") === "true";

document.body.classList.toggle("dark", darkMode);

function updateTaskCount() {
  taskCount.textContent = `${tasks.length} Tasks`;
}

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function renderTasks() {
  taskList.innerHTML = "";
  const searchText = searchTask.value.toLowerCase();
  const categoryFilter = filterCategory.value;
  const priorityFilter = filterPriority.value;

  tasks
    .filter(t => 
      t.text.toLowerCase().includes(searchText) &&
      (categoryFilter === "All" || t.category === categoryFilter) &&
      (priorityFilter === "All" || t.priority === priorityFilter)
    )
    .forEach((task, index) => {
      const li = document.createElement("li");
      li.className = `task ${task.completed ? "completed" : ""}`;
      li.innerHTML = `
        <div class="info">
          <strong>${task.text}</strong>
          <small>${task.date} | <span class="priority-${task.priority.toLowerCase()}">${task.priority}</span> | ${task.category}</small>
        </div>
        <div>
          <button onclick="toggleComplete(${index})"><i class="fa fa-check"></i></button>
          <button onclick="deleteTask(${index})"><i class="fa fa-trash"></i></button>
        </div>
      `;
      taskList.appendChild(li);
    });

  updateTaskCount();
}

function addTask() {
  const text = taskInput.value.trim();
  if (!text) return;

  tasks.push({
    text,
    date: taskDate.value || "No date",
    priority: taskPriority.value,
    category: taskCategory.value,
    completed: false
  });

  taskInput.value = "";
  saveTasks();
  renderTasks();
}

function toggleComplete(index) {
  tasks[index].completed = !tasks[index].completed;
  saveTasks();
  renderTasks();

  if (tasks[index].completed) {
    showToast("🎉 Task Completed!");
  }
}

function deleteTask(index) {
  tasks.splice(index, 1);
  saveTasks();
  renderTasks();
}

function clearAll() {
  tasks = [];
  saveTasks();
  renderTasks();
}

function clearCompleted() {
  tasks = tasks.filter(t => !t.completed);
  saveTasks();
  renderTasks();
}

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("show");
  setTimeout(() => toast.classList.remove("show"), 2000);
}

toggleTheme.addEventListener("click", () => {
  darkMode = !darkMode;
  localStorage.setItem("darkMode", darkMode);
  document.body.classList.toggle("dark", darkMode);
});

addTaskBtn.addEventListener("click", addTask);
clearAllBtn.addEventListener("click", clearAll);
clearCompletedBtn.addEventListener("click", clearCompleted);
searchTask.addEventListener("input", renderTasks);
filterCategory.addEventListener("change", renderTasks);
filterPriority.addEventListener("change", renderTasks);

renderTasks();
