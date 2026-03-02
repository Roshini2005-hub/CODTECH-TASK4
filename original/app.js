// Original To-Do App - Unoptimized Version
// Source: Open-source To-Do App (before refactoring)

var todos = [];
var completedTodos = [];

function addTodo(title, description, priority) {
  var todo = {};
  todo.id = Math.floor(Math.random() * 10000);
  todo.title = title;
  todo.description = description;
  todo.priority = priority;
  todo.completed = false;
  todo.createdAt = new Date();
  todos.push(todo);
  saveTodos();
  renderTodos();
}

function deleteTodo(id) {
  var newTodos = [];
  for (var i = 0; i < todos.length; i++) {
    if (todos[i].id != id) {
      newTodos.push(todos[i]);
    }
  }
  todos = newTodos;
  saveTodos();
  renderTodos();
}

function completeTodo(id) {
  for (var i = 0; i < todos.length; i++) {
    if (todos[i].id == id) {
      todos[i].completed = true;
      completedTodos.push(todos[i]);
      var newTodos = [];
      for (var j = 0; j < todos.length; j++) {
        if (todos[j].id != id) {
          newTodos.push(todos[j]);
        }
      }
      todos = newTodos;
      break;
    }
  }
  saveTodos();
  renderTodos();
}

function searchTodos(keyword) {
  var results = [];
  for (var i = 0; i < todos.length; i++) {
    if (todos[i].title.indexOf(keyword) != -1) {
      results.push(todos[i]);
    } else if (todos[i].description.indexOf(keyword) != -1) {
      results.push(todos[i]);
    }
  }
  return results;
}

function getPriorityTodos(priority) {
  var results = [];
  for (var i = 0; i < todos.length; i++) {
    if (todos[i].priority == priority) {
      results.push(todos[i]);
    }
  }
  return results;
}

function saveTodos() {
  var data = JSON.stringify(todos);
  localStorage.setItem("todos", data);
  var completedData = JSON.stringify(completedTodos);
  localStorage.setItem("completedTodos", completedData);
}

function loadTodos() {
  var data = localStorage.getItem("todos");
  if (data != null) {
    todos = JSON.parse(data);
  }
  var completedData = localStorage.getItem("completedTodos");
  if (completedData != null) {
    completedTodos = JSON.parse(completedData);
  }
}

function renderTodos() {
  var list = document.getElementById("todo-list");
  list.innerHTML = "";
  for (var i = 0; i < todos.length; i++) {
    var item = document.createElement("li");
    item.innerHTML = "<b>" + todos[i].title + "</b> - " + todos[i].description +
      " [Priority: " + todos[i].priority + "]" +
      "<button onclick='completeTodo(" + todos[i].id + ")'>Complete</button>" +
      "<button onclick='deleteTodo(" + todos[i].id + ")'>Delete</button>";
    list.appendChild(item);
  }
}

function countByPriority() {
  var high = 0;
  var medium = 0;
  var low = 0;
  for (var i = 0; i < todos.length; i++) {
    if (todos[i].priority == "high") {
      high++;
    }
    if (todos[i].priority == "medium") {
      medium++;
    }
    if (todos[i].priority == "low") {
      low++;
    }
  }
  console.log("High: " + high + ", Medium: " + medium + ", Low: " + low);
}

loadTodos();
renderTodos();