const taskForm = document.getElementById("taskForm");
const taskInput = document.getElementById("taskInput");
const addTaskBtn = document.getElementById("addTaskBtn");
const taskList = document.getElementById("taskList");

// Add a new task
function addTask(e) {
  if (e) e.preventDefault();

  const value = taskInput.value.trim();
  if (!value) {
    alert("Please enter a task");
    return;
  }

  const li = document.createElement("li");
  li.textContent = value;

  const span = document.createElement("span");
  span.innerHTML = "\u00d7"; // delete icon
  li.appendChild(span);

  taskList.appendChild(li);
  taskInput.value = "";
  saveData();
}

addTaskBtn.addEventListener("click", addTask);
taskForm.addEventListener("submit", addTask);

// Handle checking and deleting
taskList.addEventListener("click", function (e) {
  const li = e.target.closest("li");
  if (!li) return;

  // If delete icon (or anything inside it) was clicked
  if (e.target.closest("span")) {
    li.remove();
    saveData();
    return;
  }

  // Otherwise toggle checked
  li.classList.toggle("checked");
  saveData();
});

function saveData() {
  localStorage.setItem("data", taskList.innerHTML);
}

function showTask() {
  const data = localStorage.getItem("data");
  if (data) {
    taskList.innerHTML = data;
  }
}

showTask();