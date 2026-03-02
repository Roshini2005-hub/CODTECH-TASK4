/**
 * To-Do App - Refactored & Optimized Version
 * Improvements: ES6+, modular code, reduced redundancy,
 * better performance, improved readability & maintainability.
 */

// ─── State ────────────────────────────────────────────────────────────────────

const state = {
  todos: [],
  completedTodos: [],
};

// ─── Utility Helpers ──────────────────────────────────────────────────────────

/**
 * Generates a unique numeric ID using timestamp + random suffix.
 * @returns {number}
 */
const generateId = () => Date.now() + Math.floor(Math.random() * 1000);

/**
 * Finds a todo by its ID from a given list.
 * @param {Array} list - Array of todo objects.
 * @param {number} id - The todo ID to find.
 * @returns {Object|undefined}
 */
const findById = (list, id) => list.find((todo) => todo.id === id);

/**
 * Removes a todo by ID from a given list (returns new array).
 * @param {Array} list
 * @param {number} id
 * @returns {Array}
 */
const removeById = (list, id) => list.filter((todo) => todo.id !== id);

// ─── Persistence ──────────────────────────────────────────────────────────────

/**
 * Persists current state to localStorage.
 */
const saveState = () => {
  localStorage.setItem("todos", JSON.stringify(state.todos));
  localStorage.setItem("completedTodos", JSON.stringify(state.completedTodos));
};

/**
 * Loads saved state from localStorage into memory.
 */
const loadState = () => {
  state.todos = JSON.parse(localStorage.getItem("todos")) ?? [];
  state.completedTodos =
    JSON.parse(localStorage.getItem("completedTodos")) ?? [];
};

// ─── Core Actions ─────────────────────────────────────────────────────────────

/**
 * Adds a new todo item.
 * @param {string} title
 * @param {string} description
 * @param {'high'|'medium'|'low'} priority
 */
const addTodo = (title, description, priority) => {
  const todo = {
    id: generateId(),
    title,
    description,
    priority,
    completed: false,
    createdAt: new Date().toISOString(),
  };
  state.todos.push(todo);
  saveState();
  renderTodos();
};

/**
 * Deletes a todo by ID.
 * @param {number} id
 */
const deleteTodo = (id) => {
  state.todos = removeById(state.todos, id);
  saveState();
  renderTodos();
};

/**
 * Marks a todo as complete and moves it to completedTodos.
 * @param {number} id
 */
const completeTodo = (id) => {
  const todo = findById(state.todos, id);
  if (!todo) return;

  todo.completed = true;
  state.completedTodos.push(todo);
  state.todos = removeById(state.todos, id);

  saveState();
  renderTodos();
};

// ─── Search & Filter ──────────────────────────────────────────────────────────

/**
 * Searches todos by keyword (case-insensitive match on title or description).
 * @param {string} keyword
 * @returns {Array}
 */
const searchTodos = (keyword) => {
  const lower = keyword.toLowerCase();
  return state.todos.filter(
    ({ title, description }) =>
      title.toLowerCase().includes(lower) ||
      description.toLowerCase().includes(lower)
  );
};

/**
 * Filters todos by priority level.
 * @param {'high'|'medium'|'low'} priority
 * @returns {Array}
 */
const getTodosByPriority = (priority) =>
  state.todos.filter((todo) => todo.priority === priority);

// ─── Analytics ────────────────────────────────────────────────────────────────

/**
 * Logs a count of todos grouped by priority.
 */
const countByPriority = () => {
  const counts = state.todos.reduce(
    (acc, { priority }) => {
      acc[priority] = (acc[priority] || 0) + 1;
      return acc;
    },
    { high: 0, medium: 0, low: 0 }
  );
  console.log(
    `High: ${counts.high}, Medium: ${counts.medium}, Low: ${counts.low}`
  );
};

// ─── Rendering ────────────────────────────────────────────────────────────────

/**
 * Creates the HTML for a single todo list item.
 * @param {Object} todo
 * @returns {HTMLLIElement}
 */
const createTodoElement = ({ id, title, description, priority }) => {
  const item = document.createElement("li");
  item.dataset.id = id;
  item.innerHTML = `
    <strong>${title}</strong> — ${description}
    <span class="badge priority-${priority}">${priority}</span>
    <button class="btn-complete" data-id="${id}">Complete</button>
    <button class="btn-delete"   data-id="${id}">Delete</button>
  `;
  return item;
};

/**
 * Renders all current todos using event delegation (no inline handlers).
 */
const renderTodos = () => {
  const list = document.getElementById("todo-list");
  list.innerHTML = "";

  const fragment = document.createDocumentFragment();
  state.todos.forEach((todo) => fragment.appendChild(createTodoElement(todo)));
  list.appendChild(fragment);
};

// ─── Event Delegation ─────────────────────────────────────────────────────────

document.getElementById("todo-list").addEventListener("click", ({ target }) => {
  const id = Number(target.dataset.id);
  if (!id) return;

  if (target.classList.contains("btn-complete")) completeTodo(id);
  if (target.classList.contains("btn-delete")) deleteTodo(id);
});

// ─── Init ─────────────────────────────────────────────────────────────────────

loadState();
renderTodos();