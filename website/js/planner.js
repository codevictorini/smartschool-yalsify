"use strict";

(() => {
  const TASKS_KEY = "yalsify_web_workspace_tasks";
  const FAVORITES_KEY = "yalsify_web_workspace_favorites";
  const taskStatus = document.getElementById("task-status");
  const favoriteStatus = document.getElementById("favorite-status");
  let tasks = [];
  let favorites = [];
  const PLANNER_KEY = "yalsifyPlanner";
  let weekOffset = 0;

  function readList(key, validateItem, label) {
    const raw = localStorage.getItem(key);
    if (raw === null) return [];
    let value;
    try {
      value = JSON.parse(raw);
    } catch {
      throw new Error(`De opgeslagen ${label} konden niet worden gelezen.`);
    }
    if (!Array.isArray(value) || value.length > 1000 || value.some((item) => !validateItem(item))) {
      throw new Error(`De opgeslagen ${label} hebben een ongeldig formaat.`);
    }
    return value;
  }

  function validTask(task) {
    return task &&
      typeof task.id === "string" &&
      typeof task.title === "string" &&
      task.title.length > 0 &&
      task.title.length <= 160 &&
      (task.dueDate === "" || /^\d{4}-\d{2}-\d{2}$/.test(task.dueDate)) &&
      typeof task.done === "boolean";
  }

  function validFavorite(favorite) {
    if (
      !favorite ||
      typeof favorite.id !== "string" ||
      typeof favorite.title !== "string" ||
      favorite.title.length < 1 ||
      favorite.title.length > 80 ||
      typeof favorite.url !== "string" ||
      favorite.url.length > 2000
    ) return false;
    try {
      const url = new URL(favorite.url);
      return ["http:", "https:"].includes(url.protocol) && !url.username && !url.password;
    } catch {
      return false;
    }
  }

  function save(key, value, status) {
    try {
      localStorage.setItem(key, JSON.stringify(value));
      status.textContent = "";
      status.classList.remove("error");
      return true;
    } catch {
      status.textContent = "Opslaan is niet gelukt. Controleer of lokale opslag beschikbaar is.";
      status.classList.add("error");
      return false;
    }
  }

  function createId() {
    return typeof crypto.randomUUID === "function"
      ? crypto.randomUUID()
      : `${Date.now()}-${Math.random().toString(36).slice(2)}`;
  }

  function renderTasks() {
    const list = document.getElementById("task-list");
    list.replaceChildren();
    tasks.forEach((task) => {
      const item = document.createElement("li");
      item.className = `list-item${task.done ? " is-done" : ""}`;
      const checkbox = document.createElement("input");
      checkbox.type = "checkbox";
      checkbox.checked = task.done;
      checkbox.setAttribute("aria-label", `Taak afronden: ${task.title}`);
      checkbox.addEventListener("change", () => {
        const next = tasks.map((candidate) =>
          candidate.id === task.id ? { ...candidate, done: checkbox.checked } : candidate
        );
        if (save(TASKS_KEY, next, taskStatus)) {
          tasks = next;
          renderTasks();
          renderWeek();
        } else {
          checkbox.checked = task.done;
        }
      });
      const copy = document.createElement("span");
      copy.className = "item-copy";
      const title = document.createElement("strong");
      title.textContent = task.title;
      copy.appendChild(title);
      if (task.dueDate) {
        const dueDate = document.createElement("small");
        const date = new Date(`${task.dueDate}T00:00:00`);
        dueDate.textContent = Number.isNaN(date.getTime())
          ? task.dueDate
          : `Deadline: ${new Intl.DateTimeFormat("nl-BE", { day: "numeric", month: "short", year: "numeric" }).format(date)}`;
        copy.appendChild(dueDate);
      }
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "remove";
      remove.textContent = "Verwijder";
      remove.setAttribute("aria-label", `Taak verwijderen: ${task.title}`);
      remove.addEventListener("click", () => {
        const next = tasks.filter((candidate) => candidate.id !== task.id);
        if (save(TASKS_KEY, next, taskStatus)) {
          tasks = next;
          renderTasks();
          renderWeek();
        }
      });
      item.append(checkbox, copy, remove);
      list.appendChild(item);
    });
    const openTasks = tasks.filter((task) => !task.done).length;
    taskStatus.textContent = `${openTasks} open ${openTasks === 1 ? "taak" : "taken"}`;
  }

  function renderFavorites() {
    const list = document.getElementById("favorite-list");
    list.replaceChildren();
    favorites.forEach((favorite) => {
      const item = document.createElement("li");
      item.className = "list-item";
      const copy = document.createElement("span");
      copy.className = "item-copy";
      const link = document.createElement("a");
      link.href = favorite.url;
      link.target = "_blank";
      link.rel = "noopener noreferrer";
      link.textContent = favorite.title;
      link.title = favorite.url;
      const address = document.createElement("small");
      address.textContent = new URL(favorite.url).hostname;
      copy.append(link, address);
      const remove = document.createElement("button");
      remove.type = "button";
      remove.className = "remove";
      remove.textContent = "Verwijder";
      remove.setAttribute("aria-label", `Link verwijderen: ${favorite.title}`);
      remove.addEventListener("click", () => {
        const next = favorites.filter((candidate) => candidate.id !== favorite.id);
        if (save(FAVORITES_KEY, next, favoriteStatus)) {
          favorites = next;
          renderFavorites();
        }
      });
      item.append(copy, remove);
      list.appendChild(item);
    });
    favoriteStatus.textContent = `${favorites.length} ${favorites.length === 1 ? "bewaarde link" : "bewaarde links"}`;
  }

  document.getElementById("task-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const title = document.getElementById("task-title").value.trim();
    const dueDate = document.getElementById("task-date").value;
    if (!title || title.length > 160) {
      taskStatus.textContent = "Vul een taak in van maximaal 160 tekens.";
      taskStatus.classList.add("error");
      return;
    }
    const next = [{ id: createId(), title, dueDate, done: false }, ...tasks];
    if (save(TASKS_KEY, next, taskStatus)) {
      tasks = next;
      event.currentTarget.reset();
      renderTasks();
      renderWeek();
    }
  });

  document.getElementById("favorite-form").addEventListener("submit", (event) => {
    event.preventDefault();
    const title = document.getElementById("favorite-title").value.trim();
    const rawUrl = document.getElementById("favorite-url").value.trim();
    let url;
    try {
      url = new URL(rawUrl);
    } catch {
      favoriteStatus.textContent = "Vul een geldig webadres in.";
      favoriteStatus.classList.add("error");
      return;
    }
    if (
      !title ||
      title.length > 80 ||
      rawUrl.length > 2000 ||
      !["http:", "https:"].includes(url.protocol) ||
      url.username ||
      url.password
    ) {
      favoriteStatus.textContent = "Gebruik een naam van maximaal 80 tekens en een geldige http- of https-link.";
      favoriteStatus.classList.add("error");
      return;
    }
    const favorite = { id: createId(), title, url: url.toString() };
    const next = [favorite, ...favorites];
    if (save(FAVORITES_KEY, next, favoriteStatus)) {
      favorites = next;
      event.currentTarget.reset();
      renderFavorites();
    }
  });

  function localDateString(date) {
    return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, "0")}-${String(date.getDate()).padStart(2, "0")}`;
  }

  function readPlanner() {
    try {
      const payload = JSON.parse(localStorage.getItem(PLANNER_KEY) || "null");
      if (
        payload?.format !== "yalsify-planner" ||
        payload.version !== 1 ||
        !Array.isArray(payload.lessons) ||
        !Array.isArray(payload.todos)
      ) return { lessons: [], todos: [] };
      return payload;
    } catch {
      return { lessons: [], todos: [] };
    }
  }

  function renderWeek() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const monday = new Date(today);
    monday.setDate(today.getDate() - ((today.getDay() + 6) % 7) + weekOffset * 7);
    const sunday = new Date(monday);
    sunday.setDate(monday.getDate() + 6);
    document.getElementById("week-range").textContent =
      `${new Intl.DateTimeFormat("nl-BE", { day: "numeric", month: "short" }).format(monday)} – ` +
      `${new Intl.DateTimeFormat("nl-BE", { day: "numeric", month: "short", year: "numeric" }).format(sunday)}`;

    const planner = readPlanner();
    const grid = document.getElementById("week-grid");
    grid.replaceChildren();
    for (let index = 0; index < 7; index++) {
      const date = new Date(monday);
      date.setDate(monday.getDate() + index);
      const dateKey = localDateString(date);
      const day = document.createElement("div");
      day.className = "week-day";
      if (dateKey === localDateString(today)) day.classList.add("today");
      const heading = document.createElement("h3");
      heading.textContent = new Intl.DateTimeFormat("nl-BE", { weekday: "short", day: "numeric" }).format(date);
      day.appendChild(heading);

      planner.lessons
        .filter((lesson) => lesson.date === dateKey)
        .sort((a, b) => a.start.localeCompare(b.start))
        .forEach((lesson) => {
          const item = document.createElement("article");
          item.className = "week-item";
          const title = document.createElement("strong");
          title.textContent = lesson.title;
          const time = document.createElement("time");
          time.textContent = lesson.end ? `${lesson.start}–${lesson.end}` : lesson.start;
          item.append(title, time);
          day.appendChild(item);
        });

      const smartschoolTodos = planner.todos.filter((todo) => todo.deadline === dateKey);
      const ownTodos = tasks.filter((task) => task.dueDate === dateKey);
      [...smartschoolTodos.map((todo) => ({ title: todo.title, done: false })), ...ownTodos]
        .forEach((todo) => {
          const item = document.createElement("article");
          item.className = `week-item todo${todo.done ? " done" : ""}`;
          const title = document.createElement("strong");
          title.textContent = todo.title;
          item.appendChild(title);
          day.appendChild(item);
        });

      grid.appendChild(day);
    }
    const lessonCount = planner.lessons.filter((lesson) => {
      const date = new Date(`${lesson.date}T00:00:00`);
      return date >= monday && date <= sunday;
    }).length;
    document.getElementById("planner-status").textContent =
      `${lessonCount} lesuren in deze week${weekOffset === 0 ? " · Huidige week" : ""}`;
  }

  document.getElementById("week-prev").addEventListener("click", () => {
    weekOffset--;
    renderWeek();
  });
  document.getElementById("week-next").addEventListener("click", () => {
    weekOffset++;
    renderWeek();
  });
  document.getElementById("week-today").addEventListener("click", () => {
    weekOffset = 0;
    renderWeek();
  });
  window.addEventListener("yalsify-planner-updated", renderWeek);

  try {
    tasks = readList(TASKS_KEY, validTask, "taken");
    favorites = readList(FAVORITES_KEY, validFavorite, "bewaarde links");
    renderTasks();
    renderFavorites();
    renderWeek();
  } catch (error) {
    taskStatus.textContent = error.message;
    favoriteStatus.textContent = error.message;
    taskStatus.classList.add("error");
    favoriteStatus.classList.add("error");
    document.querySelectorAll(".form input,.form button").forEach((input) => { input.disabled = true; });
  }
})();
