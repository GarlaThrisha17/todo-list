let tasks = [];

function addTask() {
    let input = document.getElementById("taskInput");
    let taskText = input.value.trim();

    if (taskText === "") {
        alert("Enter a task!");
        return;
    }

    let task = {
        text: taskText,
        completed: false
    };

    tasks.push(task);
    input.value = "";
    displayTasks();
}

function displayTasks() {
    let taskList = document.getElementById("taskList");
    taskList.innerHTML = "";

    let completedCount = 0;

    tasks.forEach((task, index) => {

        let li = document.createElement("li");

        let leftDiv = document.createElement("div");
        leftDiv.classList.add("task-left");

        let checkbox = document.createElement("input");
        checkbox.type = "checkbox";
        checkbox.checked = task.completed;

        checkbox.onclick = function() {
            task.completed = !task.completed;
            displayTasks();
        };

        let span = document.createElement("span");
        span.textContent = task.text;

        if (task.completed) {
            span.classList.add("completed");
            completedCount++;
        }

        leftDiv.appendChild(checkbox);
        leftDiv.appendChild(span);

        let actionDiv = document.createElement("div");

        let deleteBtn = document.createElement("span");
        deleteBtn.textContent = "Delete";
        deleteBtn.classList.add("action-btn");
        deleteBtn.onclick = function() {
            tasks.splice(index, 1);
            displayTasks();
        };

        let editBtn = document.createElement("span");
        editBtn.textContent = "Edit";
        editBtn.classList.add("action-btn");
        editBtn.onclick = function() {
            let newText = prompt("Edit task:", task.text);
            if (newText !== null) {
                task.text = newText;
                displayTasks();
            }
        };

        actionDiv.appendChild(deleteBtn);
        actionDiv.appendChild(editBtn);

        li.appendChild(leftDiv);
        li.appendChild(actionDiv);

        taskList.appendChild(li);
    });

    document.getElementById("completed").textContent = completedCount;
    document.getElementById("uncompleted").textContent = tasks.length - completedCount;
}