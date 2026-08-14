const listEl = document.getElementById("task-list");
const formEl = document.getElementById("task-form");
const inputEl = document.getElementById("task-input");
const emptyStateEl = document.getElementById("empty-state");

async function api(path, options) {
  const res = await fetch(path, {
    headers: { "Content-Type": "application/json" },
    ...options,
  });
  if (!res.ok) {
    throw new Error(`Request failed: ${res.status}`);
  }
  return res.status === 204 ? null : res.json();
}

function render(tasks) {
  listEl.innerHTML = "";
  emptyStateEl.classList.toggle("empty-state--hidden", tasks.length > 0);

  for (const task of tasks) {
    const li = document.createElement("li");
    li.className = `task${task.done ? " task--done" : ""}`;

    const checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.className = "task__checkbox";
    checkbox.checked = task.done;
    checkbox.addEventListener("change", () => toggleTask(task, checkbox.checked));

    const title = document.createElement("span");
    title.className = "task__title";
    title.textContent = task.title;

    const del = document.createElement("button");
    del.className = "task__delete";
    del.setAttribute("aria-label", "Eliminar tarea");
    del.textContent = "✕";
    del.addEventListener("click", () => deleteTask(task));

    li.append(checkbox, title, del);
    listEl.append(li);
  }
}

async function loadTasks() {
  render(await api("/api/tasks"));
}

async function addTask(title) {
  await api("/api/tasks", { method: "POST", body: JSON.stringify({ title }) });
  await loadTasks();
}

async function toggleTask(task, done) {
  await api(`/api/tasks/${task.id}`, { method: "PATCH", body: JSON.stringify({ done }) });
  await loadTasks();
}

async function deleteTask(task) {
  await api(`/api/tasks/${task.id}`, { method: "DELETE" });
  await loadTasks();
}

formEl.addEventListener("submit", async (event) => {
  event.preventDefault();
  const title = inputEl.value.trim();
  if (!title) return;
  inputEl.value = "";
  await addTask(title);
});

loadTasks().catch((err) => console.error(err));
