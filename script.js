/* ==================================
   LOGIN PROTECTION
================================== */

if (
    localStorage.getItem("loggedIn") !== "true"
) {

    window.location.href = "login.html";

}
/* ==================================
   TASK MANAGEMENT SYSTEM
================================== */


/* ==================================
   GET ELEMENTS
================================== */

const taskInput = document.getElementById("taskInput");

const priorityInput =
    document.getElementById("priorityInput");

const dateInput =
    document.getElementById("dateInput");

const searchInput =
    document.getElementById("searchInput");

const filterInput =
    document.getElementById("filterInput");

const taskList =
    document.getElementById("taskList");

const totalTasks =
    document.getElementById("totalTasks");

const pendingTasks =
    document.getElementById("pendingTasks");

const completedTasks =
    document.getElementById("completedTasks");


/* ==================================
   LOAD TASKS
================================== */

let tasks =
    JSON.parse(localStorage.getItem("tasks")) || [];


/* ==================================
   ADD TASK
================================== */

function addTask() {

    const taskName =
        taskInput.value.trim();

    const priority =
        priorityInput.value;

    const dueDate =
        dateInput.value;


    /* Check task name */

    if (taskName === "") {

        alert("Please enter a task.");

        taskInput.focus();

        return;
    }


    /* Create task object */

    const task = {

        id: Date.now(),

        name: taskName,

        priority: priority,

        dueDate: dueDate,

        completed: false

    };


    /* Add task */

    tasks.push(task);


    /* Save */

    saveTasks();


    /* Clear inputs */

    taskInput.value = "";

    priorityInput.value = "Medium";

    dateInput.value = "";


    /* Display */

    displayTasks();

}


/* ==================================
   SAVE TASKS
================================== */

function saveTasks() {

    localStorage.setItem(
        "tasks",
        JSON.stringify(tasks)
    );

}


/* ==================================
   DISPLAY TASKS
================================== */

function displayTasks() {

    taskList.innerHTML = "";


    /* Search */

    const searchText =
        searchInput.value.toLowerCase().trim();


    /* Filter */

    const filter =
        filterInput.value;


    let filteredTasks =
        tasks.filter(function(task) {


            /* Search condition */

            const matchesSearch =
                task.name
                    .toLowerCase()
                    .includes(searchText);


            /* Filter condition */

            let matchesFilter = true;


            if (filter === "pending") {

                matchesFilter =
                    !task.completed;

            }


            if (filter === "completed") {

                matchesFilter =
                    task.completed;

            }


            return (
                matchesSearch &&
                matchesFilter
            );

        });


    /* No tasks */

    if (filteredTasks.length === 0) {

        taskList.innerHTML = `
            <div class="no-tasks">
                <h3>No tasks found</h3>
                <p>Add a new task to get started.</p>
            </div>
        `;

        updateStatistics();

        return;
    }


    /* Create task cards */

    filteredTasks.forEach(function(task) {

        const taskCard =
            document.createElement("div");


        taskCard.className = "task-card";


        if (task.completed) {

            taskCard.classList.add("completed");

        }


        /* Format date */

        let formattedDate = "No due date";


        if (task.dueDate) {

            const date =
                new Date(task.dueDate + "T00:00:00");


            formattedDate =
                date.toLocaleDateString(
                    "en-IN",
                    {
                        day: "2-digit",
                        month: "short",
                        year: "numeric"
                    }
                );

        }


        /* Priority class */

        let priorityClass =
            "priority-low";


        if (task.priority === "Medium") {

            priorityClass =
                "priority-medium";

        }


        if (task.priority === "High") {

            priorityClass =
                "priority-high";

        }


        /* Task HTML */

        taskCard.innerHTML = `

            <div class="task-info">

                <input
                    type="checkbox"
                    class="task-checkbox"
                    ${task.completed ? "checked" : ""}
                    onchange="toggleTask(${task.id})"
                >

                <div class="task-details">

                    <h3>

                        ${escapeHTML(task.name)}

                        <span
                            class="priority ${priorityClass}"
                        >
                            ${task.priority}
                        </span>

                    </h3>

                    <p>
                        📅 Due Date: ${formattedDate}
                    </p>

                </div>

            </div>


            <div class="task-actions">

                <button
                    class="complete-btn"
                    onclick="toggleTask(${task.id})"
                >
                    ${task.completed ? "Undo" : "Complete"}
                </button>


                <button
                    class="delete-btn"
                    onclick="deleteTask(${task.id})"
                >
                    Delete
                </button>

            </div>

        `;


        taskList.appendChild(taskCard);

    });


    updateStatistics();

}


/* ==================================
   COMPLETE / UNCOMPLETE TASK
================================== */

function toggleTask(id) {

    tasks =
        tasks.map(function(task) {

            if (task.id === id) {

                return {
                    ...task,
                    completed: !task.completed
                };

            }

            return task;

        });


    saveTasks();

    displayTasks();

}


/* ==================================
   DELETE TASK
================================== */

function deleteTask(id) {

    const confirmDelete =
        confirm("Are you sure you want to delete this task?");


    if (!confirmDelete) {

        return;

    }


    tasks =
        tasks.filter(function(task) {

            return task.id !== id;

        });


    saveTasks();

    displayTasks();

}


/* ==================================
   UPDATE STATISTICS
================================== */

function updateStatistics() {

    const total =
        tasks.length;


    const completed =
        tasks.filter(function(task) {

            return task.completed;

        }).length;


    const pending =
        total - completed;


    totalTasks.textContent =
        total;


    pendingTasks.textContent =
        pending;


    completedTasks.textContent =
        completed;

}


/* ==================================
   ESCAPE HTML
================================== */

function escapeHTML(text) {

    const div =
        document.createElement("div");

    div.textContent = text;

    return div.innerHTML;

}


/* ==================================
   ENTER KEY
================================== */

taskInput.addEventListener(
    "keypress",
    function(event) {

        if (event.key === "Enter") {

            addTask();

        }

    }
);


/* ==================================
   INITIAL DISPLAY
================================== */

displayTasks();