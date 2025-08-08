// script.js

const todoForm = document.getElementById('todo-form');
const todoInput = document.getElementById('todo-input');
const dateInput = document.getElementById('date-input');
const todoList = document.getElementById('todo-list');
const filterMonth = document.getElementById('filter-month');
const filterStatus = document.getElementById('filter-status');
const filterBtn = document.getElementById('filter-btn');
const deleteAllBtn = document.getElementById('delete-all-btn');
const noTaskRow = document.getElementById('no-task-row');

let todos = [];

// Set min date to today
const today = new Date().toISOString().split('T')[0];
dateInput.setAttribute('min', today);

function renderTodos(list = todos) {
  todoList.innerHTML = '';

  if (list.length === 0) {
    const row = document.createElement('tr');
    row.id = 'no-task-row';
    row.innerHTML = `<td colspan="4" class="center">No task found</td>`;
    todoList.appendChild(row);
    return;
  }

  list.forEach((todo, index) => {
    const row = document.createElement('tr');
    row.innerHTML = `
      <td>${todo.text}</td>
      <td>${todo.date}</td>
      <td>${todo.status}</td>
      <td>
        <button class="toggle-btn" data-index="${index}">${todo.status === 'complete' ? 'Mark Incomplete' : 'Mark Complete'}</button>
        <button class="delete-btn" data-index="${index}">Delete</button>
      </td>
    `;
    todoList.appendChild(row);
  });

  // Re-attach event listeners to dynamically added buttons
  document.querySelectorAll('.toggle-btn').forEach(button => {
    button.addEventListener('click', () => {
      const index = button.getAttribute('data-index');
      toggleStatus(index);
    });
  });

  document.querySelectorAll('.delete-btn').forEach(button => {
    button.addEventListener('click', () => {
      const index = button.getAttribute('data-index');
      deleteTodo(index);
    });
  });
}

function toggleStatus(index) {
  todos[index].status = todos[index].status === 'complete' ? 'incomplete' : 'complete';
  renderTodos();
}

function deleteTodo(index) {
  todos.splice(index, 1);
  renderTodos();
}

todoForm.addEventListener('submit', function (e) {
  e.preventDefault();

  const text = todoInput.value.trim();
  const date = dateInput.value;

  if (!text || !date) {
    alert('Please complete the form');
    return;
  }

  const selectedDate = new Date(date);
  const currentDate = new Date(today);
  if (selectedDate < currentDate) {
    alert('Cannot select a past date');
    return;
  }

  todos.push({ text, date, status: 'incomplete' });
  todoInput.value = '';
  dateInput.value = '';
  renderTodos();
});

filterBtn.addEventListener('click', () => {
  const month = filterMonth.value;
  const status = filterStatus.value;

  let filtered = [...todos];

  if (month) {
    filtered = filtered.filter(todo => todo.date.split('-')[1] === month);
  }

  if (status) {
    filtered = filtered.filter(todo => todo.status === status);
  }

  renderTodos(filtered);
});

deleteAllBtn.addEventListener('click', () => {
  if (todos.length === 0) {
    alert('No tasks to delete');
    return;
  }

  if (confirm('Are you sure you want to delete all todos?')) {
    todos.length = 0; // more reliable than reassigning
    renderTodos();
  }
});

// Initial render
renderTodos();
