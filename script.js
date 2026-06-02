const todoForm = document.getElementById("todo-form");
const todoInput = document.getElementById("todo-input");
const todoList = document.getElementById("todo-list");

const countAll = document.getElementById("count-all");
const countActive = document.getElementById("count-active");
const countCompleted = document.getElementById("count-completed");



const emptyState = document.getElementById("empty-state");
const clearCompletedBtn = document.getElementById("clear-completed-btn");

let todos = [];
let currentFilter = "all";

// Load Todos from Local Storage
function loadTodos() {
    const storedTodos = localStorage.getItem("todos");

    if (storedTodos) {
        todos = JSON.parse(storedTodos);
    }
}

// Save Todos to Local Storage
function saveTodos() {
    localStorage.setItem("todos", JSON.stringify(todos));
}

// Add Task
todoForm.addEventListener("submit", (e) => {
    e.preventDefault();

    const text = todoInput.value.trim();

    if (!text) return;

    todos.push({
        id: Date.now(),
        text: text,
        completed: false
    });

    todoInput.value = "";

    renderTodos();
});

// Render Tasks
function renderTodos() {
    saveTodos();

    todoList.innerHTML = "";

    let filteredTodos = todos;

    if (currentFilter === "active") {
        filteredTodos = todos.filter(todo => !todo.completed);
    }

    if (currentFilter === "completed") {
        filteredTodos = todos.filter(todo => todo.completed);
    }

    if (filteredTodos.length === 0) {
        emptyState.classList.remove("d-none");
    } else {
        emptyState.classList.add("d-none");
    }

    filteredTodos.forEach(todo => {
        const li = document.createElement("li");

        li.className =
            "todo-item d-flex justify-content-between align-items-center mb-2 p-2";

        li.innerHTML = `
            <div class="d-flex align-items-center gap-2">
                <input
                    type="checkbox"
                    ${todo.completed ? "checked" : ""}
                    onchange="toggleTodo(${todo.id})"
                >

                <span
                    style="
                    ${todo.completed
                ? "text-decoration: line-through; opacity:0.6;"
                : ""
            }
                    "
                >
                    ${todo.text}
                </span>
            </div>

            <button
                class="btn btn-sm btn-danger"
                onclick="deleteTodo(${todo.id})"
            >
                Delete
            </button>
        `;

        todoList.appendChild(li);
    });

    updateStats();
}

// Toggle Complete
function toggleTodo(id) {
    todos = todos.map(todo =>
        todo.id === id
            ? {
                ...todo,
                completed: !todo.completed
            }
            : todo
    );

    renderTodos();
}

// Delete Task
function deleteTodo(id) {
    todos = todos.filter(todo => todo.id !== id);

    renderTodos();
}

// Update Statistics
function updateStats() {
    const total = todos.length;
    const completed = todos.filter(todo => todo.completed).length;
    const active = total - completed;

    countAll.textContent = total;
    countActive.textContent = active;
    countCompleted.textContent = completed;


}

// Filters
document.querySelectorAll(".btn-filter").forEach(btn => {
    btn.addEventListener("click", () => {
        document
            .querySelectorAll(".btn-filter")
            .forEach(button =>
                button.classList.remove("active")
            );

        btn.classList.add("active");

        currentFilter = btn.dataset.filter;

        renderTodos();
    });
});

// Clear Completed Tasks
clearCompletedBtn.addEventListener("click", () => {
    todos = todos.filter(todo => !todo.completed);

    renderTodos();
});

// Initial Load
loadTodos();
renderTodos();

