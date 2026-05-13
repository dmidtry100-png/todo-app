import { state } from "./state.js";

export function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(state.tasks));
}

export function loadTasks() {
  const savedTasks = localStorage.getItem("tasks");

  if (!savedTasks) {
    return [];
  }

  return JSON.parse(savedTasks);
}