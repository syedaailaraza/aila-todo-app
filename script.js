let input = document.getElementById("taskInput");
let button = document.getElementById("addBtn");
let list = document.getElementById("taskList");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

// LOAD TASKS
window.onload = () => {
    tasks.forEach(task => createTask(task.text, task.completed));
};

// ADD TASK
button.addEventListener("click", () => {
    if (input.value === "") return;

    let taskObj = {
        text: input.value,
        completed: false
    };

    tasks.push(taskObj);
    saveTasks();

    createTask(taskObj.text, taskObj.completed);
    input.value = "";
});

// CREATE TASK
function createTask(text, completed) {
    let li = document.createElement("li");

    let span = document.createElement("span");
    span.innerText = text;

    if (completed) span.style.textDecoration = "line-through";

    // TOGGLE DONE
    span.addEventListener("click", () => {
        span.style.textDecoration =
            span.style.textDecoration === "line-through" ? "none" : "line-through";

        updateTask(text);
    });

    // EDIT BUTTON
    let editBtn = document.createElement("button");
    editBtn.innerText = "Edit";

    editBtn.addEventListener("click", () => {
        let newText = prompt("Edit your task:", span.innerText);
        if (newText) {
            updateTaskText(span.innerText, newText);
            span.innerText = newText;
        }
    });

    // DELETE BUTTON
    let delBtn = document.createElement("button");
    delBtn.innerText = "X";

    delBtn.addEventListener("click", () => {
        li.remove();
        deleteTask(text);
    });

    li.appendChild(span);
    li.appendChild(editBtn);
    li.appendChild(delBtn);
    list.appendChild(li);
}

// SAVE
function saveTasks() {
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

// DELETE
function deleteTask(text) {
    tasks = tasks.filter(t => t.text !== text);
    saveTasks();
}

// UPDATE DONE
function updateTask(text) {
    tasks = tasks.map(t => {
        if (t.text === text) {
            t.completed = !t.completed;
        }
        return t;
    });
    saveTasks();
}

// UPDATE TEXT
function updateTaskText(oldText, newText) {
    tasks = tasks.map(t => {
        if (t.text === oldText) {
            t.text = newText;
        }
        return t;
    });
    saveTasks();
}