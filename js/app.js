// ============================
// Selección de elementos
// ============================
const form = document.querySelector("form");
const taskInput = document.getElementById("task");
const taskList = document.querySelector("ul");
const counter = document.getElementById("counter");
const filterButtons = document.querySelectorAll("#filters button");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
let currentFilter = "all";

// ============================
// Funciones
// ============================

// Guardar en localStorage
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// Actualizar contador
function updateCounter() {
    const pendingTasks = tasks.filter(task => !task.completed).length;
    counter.textContent = `Tareas pendientes: ${pendingTasks}`;
}

// Renderizar tareas
function renderTasks() {
    taskList.innerHTML = "";

    const filteredTasks = tasks.filter(task => {
        if (currentFilter === "completed") return task.completed;
        if (currentFilter === "pending") return !task.completed;
        return true;
    });

    filteredTasks.forEach((task, index) => {
        const li = document.createElement("li");
        const span = document.createElement("span");
        const completeButton = document.createElement("button");
        const deleteButton = document.createElement("button");

        span.textContent = task.text;
        if (task.completed) span.classList.add("completed");

        completeButton.textContent = "Completada";
        deleteButton.textContent = "Eliminar";

        // Marcar como completada
        completeButton.addEventListener("click", () => {
            tasks[index].completed = !tasks[index].completed;
            saveTasks();
            renderTasks();
            updateCounter();
        });

        // Eliminar tarea con confirmación
        deleteButton.addEventListener("click", () => {
            const confirmDelete = confirm("¿Seguro que deseas eliminar esta tarea?");
            if (confirmDelete) {
                tasks.splice(index, 1);
                saveTasks();
                renderTasks();
                updateCounter();
            }
        });

        li.appendChild(span);
        li.appendChild(completeButton);
        li.appendChild(deleteButton);
        taskList.appendChild(li);
    });
}

// ============================
// Eventos
// ============================

// Agregar tarea
form.addEventListener("submit", (event) => {
    event.preventDefault();

    const taskText = taskInput.value.trim();

    if (taskText === "") {
        alert("La tarea no puede estar vacía");
        return;
    }

    tasks.push({
        text: taskText,
        completed: false
    });

    saveTasks();
    renderTasks();
    updateCounter();
    taskInput.value = "";
});

// Filtros
filterButtons.forEach(button => {
    button.addEventListener("click", () => {
        currentFilter = button.dataset.filter;
        renderTasks();
    });
});

// ============================
// Inicialización
// ============================
renderTasks();
updateCounter();
