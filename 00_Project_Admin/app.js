(function () {
  "strict";

  const storageKey = "gridComplianceResearchV1";
  const defaultState = {
    tasks: [
      { id: "A001", workstream: "Legal sources", task: "Collect current primary electricity legislation", jurisdiction: "All", status: "Not started", priority: "High", source: "", notes: "" },
      { id: "A002", workstream: "Technical standards", task: "Extract frequency and voltage requirements", jurisdiction: "All", status: "Not started", priority: "High", source: "", notes: "" },
      { id: "A003", workstream: "Enforcement", task: "Locate published enforcement decisions", jurisdiction: "All", status: "Not started", priority: "High", source: "", notes: "" }
    ],
    sources: [],
    updates: [
      { id: crypto.randomUUID(), text: "Research workspace created.", category: "Progress", jurisdiction: "All", date: new Date().toISOString() }
    ]
  };

  let state = loadState();
  let editingTaskId = null;

  function loadState() {
    try {
      const saved = JSON.parse(localStorage.getItem(storageKey));
      if (saved && Array.isArray(saved.tasks) && Array.isArray(saved.sources) && Array.isArray(saved.updates)) return saved;
    } catch (_) {}
    return structuredClone(defaultState);
  }

  function saveState() {
    localStorage.setItem(storageKey, JSON.stringify(state));
  }

  function escapeHtml(value) {
    return String(value ?? "").replace(/[&<>"']/g, char => ({
      "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#039;"
    })[char]);
  }

  function toast(message) {
    const element = document.getElementById("toast");
    element.textContent = message;
    element.classList.add("visible");
    setTimeout(() => element.classList.remove("visible"), 2200);
  }

  function formatDate(date) {
    const value = new Date(date);
    return Number.isNaN(value.getTime()) ? "" : value.toLocaleDateString(undefined, { day: "numeric", month: "short", year: "numeric" });
  }

  function switchView(view) {
    document.querySelectorAll(".view").forEach(element => element.classList.remove("active"));
    document.querySelectorAll(".nav-item").forEach(element => element.classList.toggle("active", element.dataset.view === view));
    document.getElementById(`${view}-view`).classList.add("active");
    const titles = { overview: "Research overview", tasks: "Task tracker", sources: "Source register", updates: "Update log" };
    document.getElementById("page-title").textContent = titles[view];
  }

  function recordUpdate(text, category, jurisdiction) {
    state.updates.unshift({
      id: crypto.randomUUID(), text, category, jurisdiction, date: new Date().toISOString()
    });
    saveState();
  }

  function render() {
    const completed = state.tasks.filter(task => task.status === "Completed").length;
    const progress = state.tasks.length ? Math.round(completed / state.tasks.length * 100) : 0;
    document.getElementById("progress-value").textContent = `${progress}%`;
    document.getElementById("progress-ring").style.background = `conic-gradient(var(--blue) ${progress}%, #dde4f0 ${progress}%`;
    document.getElementById("task-count").textContent = state.tasks.length;
    document.getElementById("completed-count").textContent = completed;
    document.getElementById("source-count").textContent = state.sources.length;
    document.getElementById("update-count").textContent = state.updates.length;

    document.getElementById("recent-tasks").innerHTML = state.tasks.slice(0, 5).map(task =>
      `<div class="task-row"><div><strong>${escapeHtml(task.task)}</strong><br><span>${escapeHtml(task.workstream)} · ${escapeHtml(task.jurisdiction)}</span></div><span class="badge badge-status">${escapeHtml(task.status)}</span></div>`
    ).join("") || `<p>No tasks recorded.</p>`;

    renderRecentUpdates();
    renderTasks();
    renderSources();
    renderUpdates();
  }

  function renderRecentUpdates() {
    document.getElementById("recent-updates").innerHTML = state.updates.slice(0, 4).map(update =>
      `<div class="timeline-item"><strong>${escapeHtml(update.category)} · ${escapeHtml(update.jurisdiction)}</strong><p>${escapeHtml(update.text)}</p><time>${formatDate(update.date)}</time></div>`
    ).join("") || `<p>No updates recorded.</p>`;
  }

  function renderTasks() {
    const search = document.getElementById("task-search").value.toLowerCase();
    const filter = document.getElementById("task-filter").value;
    const tasks = state.tasks.filter(task =>
      (!search || Object.values(task).join(" ").toLowerCase().includes(search)) &&
      (filter === "all" || task.status === filter)
    );
    document.getElementById("task-table").innerHTML = tasks.map(task =>
      `<tr>
        <td><strong>${escapeHtml(task.task)}</strong><br><span>${escapeHtml(task.workstream)}</span></td>
        <td>${escapeHtml(task.jurisdiction)}</td>
        <td><span class="badge badge-${task.priority.toLowerCase()}">${escapeHtml(task.priority)}</span></td>
        <td><span class="badge badge-status">${escapeHtml(task.status)}</span></td>
        <td><button class="icon-button edit-task" data-id="${escapeHtml(task.id)}" title="Edit">Edit</button></td>
      </tr>`
    ).join("") || `<tr><td colspan="5">No tasks match this filter.</td></tr>`;
  }

  function renderSources() {
    const search = document.getElementById("source-search").value.toLowerCase();
    const sources = state.sources.filter(source =>
      !search || Object.values(source).join(" ").toLowerCase().includes(search)
    );
    document.getElementById("source-table").innerHTML = sources.map(source =>
      `<tr>
        <td><strong>${escapeHtml(source.title)}</strong><br><span>${escapeHtml(source.type)}</span></td>
        <td>${escapeHtml(source.jurisdiction)}</td>
        <td>${escapeHtml(source.authority)}</td>
        <td>${escapeHtml(source.date)}</td>
        <td>${escapeHtml(source.notes)}</td>
        <td><button class="icon-button delete-source" data-id="${escapeHtml(source.id)}" title="Delete">Delete</button></td>
      </tr>`
    ).join("") || `<tr><td colspan="6">No sources recorded.</td></tr>`;
  }

  function renderUpdates() {
    document.getElementById("updates-timeline").innerHTML = state.updates.map(update =>
      `<div class="timeline-item"><strong>${escapeHtml(update.category)} · ${escapeHtml(update.jurisdiction)}</strong><p>${escapeHtml(update.text)}</p><time>${formatDate(update.date)}</time></div>`
    ).join("") || `<p>No updates recorded.</p>`;
  }

  document.querySelectorAll(".nav-item").forEach(button => button.addEventListener("click", () => switchView(button.dataset.view)));
  document.querySelectorAll("[data-open]").forEach(button => button.addEventListener("click", () => switchView(button.dataset.open)));
  document.getElementById("task-search").addEventListener("input", renderTasks);
  document.getElementById("task-filter").addEventListener("change", renderTasks);
  document.getElementById("source-search").addEventListener("input", renderSources);

  document.getElementById("add-task-button").addEventListener("click", () => {
    editingTaskId = null;
    document.getElementById("task-dialog-title").textContent = "Add task";
    document.getElementById("task-form").reset();
    document.getElementById("task-dialog").showModal();
  });

  document.getElementById("task-table").addEventListener("click", event => {
    const button = event.target.closest(".edit-task");
    if (!button) return;
    const task = state.tasks.find(item => item.id === button.dataset.id);
    if (!task) return;
    editingTaskId = task.id;
    const form = document.getElementById("task-form");
    ["task", "workstream", "jurisdiction", "priority", "status", "source", "notes"].forEach(name => {
      const field = form.elements[name];
      const key = name === "source" ? "source" : name;
      if (field) field.value = task[key] ?? "";
    });
    document.getElementById("task-dialog-title").textContent = "Edit task";
    document.getElementById("task-dialog").showModal();
  });

  document.getElementById("save-task").addEventListener("click", event => {
    event.preventDefault();
    const form = document.getElementById("task-form");
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const taskData = {
      task: data.get("task"), workstream: data.get("workstream"), jurisdiction: data.get("jurisdiction"),
      priority: data.get("priority"), status: data.get("status"), source: data.get("source"), notes: data.get("notes")
    };
    if (editingTaskId) {
      const index = state.tasks.findIndex(task => task.id === editingTaskId);
      state.tasks[index] = { ...state.tasks[index], ...taskData };
    } else {
      state.tasks.push({ id: `A${String(state.tasks.length + 1).padStart(3, "0")}`, ...taskData });
    }
    recordUpdate(editingTaskId ? `Updated task: ${taskData.task}` : `Added task: ${taskData.task}`, "Progress", taskData.jurisdiction);
    saveState();
    document.getElementById("task-dialog").close();
    render();
    toast("Task saved");
  });

  document.getElementById("add-source-button").addEventListener("click", () => {
    document.getElementById("source-form").reset();
    document.getElementById("source-dialog").showModal();
  });

  document.getElementById("save-source").addEventListener("click", event => {
    event.preventDefault();
    const form = document.getElementById("source-form");
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    const source = {
      id: crypto.randomUUID(), title: data.get("title"), jurisdiction: data.get("jurisdiction"),
      type: data.get("type"), authority: data.get("authority"), date: data.get("date"),
      url: data.get("url"), path: data.get("path"), notes: data.get("notes")
    };
    state.sources.push(source);
    recordUpdate(`Added source: ${source.title}`, "Source", source.jurisdiction);
    saveState();
    document.getElementById("source-dialog").close();
    render();
    toast("Source saved");
  });

  document.getElementById("source-table").addEventListener("click", event => {
    const button = event.target.closest(".delete-source");
    if (!button) return;
    const source = state.sources.find(item => item.id === button.dataset.id);
    if (source && confirm(`Delete "${source.title}"?`)) {
      state.sources = state.sources.filter(item => item.id !== source.id);
      recordUpdate(`Deleted source: ${source.title}`, "Source", source.jurisdiction);
      saveState();
      render();
    }
  });

  document.getElementById("add-update-button").addEventListener("click", () => {
    document.getElementById("update-form").reset();
    document.getElementById("update-dialog").showModal();
  });

  document.getElementById("save-update").addEventListener("click", event => {
    event.preventDefault();
    const form = document.getElementById("update-form");
    if (!form.reportValidity()) return;
    const data = new FormData(form);
    recordUpdate(data.get("text"), data.get("category"), data.get("jurisdiction"));
    saveState();
    document.getElementById("update-dialog").close();
    render();
    toast("Update recorded");
  });

  document.getElementById("export-button").addEventListener("click", () => {
    const blob = new Blob([JSON.stringify(state, null, 2)], { type: "application/json" });
    const url = URL.createObjectURL(blob);
    const link = document.createElement("a");
    link.href = url;
    link.download = `grid-compliance-research-backup-${new Date().toISOString().slice(0, 10)}.json`;
    link.click();
    URL.revokeObjectURL(url);
  });

  render();
})();
