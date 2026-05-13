import { saveTasks } from "./storage.js";

const activeCount = document.querySelector("#active-count");

const completedCount = document.querySelector("#completed-count");

const emptyState = document.querySelector("#todo-empty");

const formContainer = document.querySelector("#todo-form");

export const list = document.querySelector("#todo-list");

export const input = document.createElement("input");

input.placeholder = "Add a new task...";

export const button = document.createElement("button");
button.textContent = "Добавить задачу";

formContainer.append(input, button);

export function createTaskElement(task, onToggle, onDelete) {
  const li = document.createElement("li");
  li.classList.add("todo-item");

  const content = document.createElement("div");
  content.classList.add("todo-item__content");

  const checkbox = document.createElement("div");
  checkbox.classList.add("todo-item__checkbox");

  const text = document.createElement("span");
  text.classList.add("todo-item__text");
  text.textContent = task.text;

  const deleteBtn = document.createElement("button");
  deleteBtn.classList.add("todo-item__delete");
  deleteBtn.textContent = "❌";

  if (task.done) {
    li.classList.add("done");
  }

  li.addEventListener("click", function () {
    onToggle(task, li);
  });

  text.addEventListener("dblclick", function (event) {
    event.stopPropagation();

    const editInput = document.createElement("input");

    editInput.value = task.text;

    text.replaceWith(editInput);

    editInput.focus();

    editInput.addEventListener("keydown", function (event) {
      if (event.key === "Enter") {
        const newText = editInput.value.trim();

        if (newText === "") return;

        task.text = newText;

        saveTasks();

        text.textContent = newText;

        editInput.replaceWith(text);
      }
    });

    editInput.addEventListener("blur", function () {
      text.textContent = task.text;

      editInput.replaceWith(text);
    });
  });

  deleteBtn.addEventListener("click", function (event) {
    event.stopPropagation();

    onDelete(task, li);
  });

  content.append(checkbox, text);

  li.append(content, deleteBtn);

  list.appendChild(li);
}

export function updateEmptyState(tasks) {
  if (tasks.length === 0) {
    emptyState.style.display = "flex";
  } else {
    emptyState.style.display = "none";
  }
}

export function updateCounters(tasks) {
  const activeTasks = tasks.filter((task) => !task.done);

  const completedTasks = tasks.filter((task) => task.done);

  activeCount.textContent = activeTasks.length;

  completedCount.textContent = completedTasks.length;
}
