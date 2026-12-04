
function updateTasks() {

    let tasks = document.querySelectorAll(".task");

    let done = 0;

    tasks.forEach(function (task) {

        let checkbox = task.querySelector("input");

        if (checkbox.checked) {
            done++;
        }

    });

    document.getElementById("all").innerText = tasks.length;

    document.getElementById("done").innerText = done;

    document.getElementById("left").innerText =
        tasks.length - done;
}


function addTask() {

    let name = prompt("Тапшырманын атын жаз:");

    if (!name) {
        return;
    }

    let tasks = document.getElementById("tasks");

    let newTask = document.createElement("div");

    newTask.className = "task";

    newTask.innerHTML = `
        <input type="checkbox" onchange="updateTasks()">
        <span>${name}</span>
    `;

    tasks.appendChild(newTask);

    updateTasks();
}