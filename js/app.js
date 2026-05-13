import { state } from "./state.js";
import { saveTasks, loadTasks } from "./storage.js";
import {
  input,
  button,
  list,
  createTaskElement,
  updateEmptyState,
  updateCounters,
} from "./ui.js";

const themeToggle = document.querySelector("#theme-toggle");
const filterButtons = document.querySelectorAll(".filter-btn");
const clearCompletedButton = document.querySelector("#clear-completed");

function setTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);

  localStorage.setItem("theme", theme);

  themeToggle.textContent = theme === "dark" ? "☀️" : "🌙";
}

function applyFilter() {
  const tasksElements = document.querySelectorAll(".todo-item");

  tasksElements.forEach((element, index) => {
    const task = state.tasks[index];

    const isCompleted = task.done;

    if (state.filter === "active" && isCompleted) {
      element.style.display = "none";
      return;
    }

    if (state.filter === "completed" && !isCompleted) {
      element.style.display = "none";
      return;
    }

    element.style.display = "flex";
  });
}

const savedTheme = localStorage.getItem("theme") || "light";

setTheme(savedTheme);

themeToggle.addEventListener("click", function () {
  const currentTheme = document.documentElement.getAttribute("data-theme");

  const newTheme = currentTheme === "dark" ? "light" : "dark";

  setTheme(newTheme);
});

filterButtons.forEach((button) => {
  button.addEventListener("click", function () {
    filterButtons.forEach((btn) => {
      btn.classList.remove("active");
    });

    button.classList.add("active");

    state.filter = button.dataset.filter;

    applyFilter();
    updateCounters(state.tasks);
  });
});

clearCompletedButton.addEventListener("click", function () {
  state.tasks = state.tasks.filter((task) => !task.done);

  list.innerHTML = "";

  state.tasks.forEach((task) => {
    createTaskElement(task, handleToggleTask, handleDeleteTask);
  });

  saveTasks();

  updateEmptyState(state.tasks);
  applyFilter();
  updateCounters(state.tasks);
});

function handleToggleTask(task, element) {
  task.done = !task.done;

  element.classList.toggle("done");

  saveTasks();
  updateEmptyState(state.tasks);
  applyFilter();
  updateCounters(state.tasks);
}

function handleDeleteTask(task, element) {
  const index = state.tasks.indexOf(task);

  state.tasks.splice(index, 1);

  element.remove();

  saveTasks();
  updateEmptyState(state.tasks);
  applyFilter();
  updateCounters(state.tasks);
}

button.addEventListener("click", function () {
  const value = input.value.trim();

  if (value === "") return;

  const newTask = {
    text: value,
    done: false,
  };

  state.tasks.push(newTask);

  createTaskElement(newTask, handleToggleTask, handleDeleteTask);

  saveTasks();

  updateEmptyState(state.tasks);

  applyFilter();

  updateCounters(state.tasks);

  console.log(state.tasks);

  input.value = "";
});

input.addEventListener("keydown", function (event) {
  if (event.key === "Enter") {
    button.click();
  }
});

console.log(state);

const savedTasks = loadTasks();

savedTasks.forEach((task) => {
  state.tasks.push(task);

  createTaskElement(task, handleToggleTask, handleDeleteTask);
});

updateEmptyState(state.tasks);
applyFilter();
updateCounters(state.tasks);
