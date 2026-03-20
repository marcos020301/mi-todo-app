const input = document.getElementById("taskInput");
const daySelect = document.getElementById("daySelect");
const button = document.getElementById("addBtn");
const list = document.getElementById("taskList");


// Array donde guardamos tareas
let tasks = [];

// Cargar tareas al iniciar
document.addEventListener("DOMContentLoaded", function () {
  const savedTasks = localStorage.getItem("tasks");

  if (savedTasks) {
    tasks = JSON.parse(savedTasks);

    tasks.forEach(task => {
      addTaskToDOM(task);
    });
  }
});

// Añadir tarea
button.addEventListener("click", function () {
  const taskText = input.value;
  if (taskText === "") return;

  const newTask = {
    text: taskText,
    completed: false,
    day: daySelect.value
  };

  tasks.push(newTask);
  saveTasks();
  addTaskToDOM(newTask);

  input.value = "";
});

// Función para guardar en localStorage
function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTaskToDOM(task) {
  const dayDiv = document.getElementById(task.day);
  const ul = dayDiv.querySelector("ul");

  const li = document.createElement("li");
  li.textContent = task.text;

  if (task.completed) {
    li.classList.add("completed");
  }

  li.addEventListener("click", function () {
    task.completed = !task.completed;
    li.classList.toggle("completed");
    saveTasks();
  });

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "X";

  deleteBtn.addEventListener("click", function (e) {
    e.stopPropagation();
    li.remove();
    tasks = tasks.filter(t => t !== task);
    saveTasks();
  });

  li.appendChild(deleteBtn);
  ul.appendChild(li);
}

function filterTasks(type) {
  // limpiar todo
  document.querySelectorAll(".day ul").forEach(ul => ul.innerHTML = "");

  // volver a pintar según filtro
  tasks.forEach(task => {
    if (type === "all") {
      addTaskToDOM(task);
    } else if (type === "completed" && task.completed) {
      addTaskToDOM(task);
    } else if (type === "pending" && !task.completed) {
      addTaskToDOM(task);
    }
  });
}