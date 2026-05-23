let tasks = [];

let currentFilter = "all";

function addTask(){
    const input = document.getElementById("task-input");
    const text = input.value.trim()

    if(!text) return;

    tasks.unshift({
        id: Date.now(),
        text: text,
        done: false,
    });

    input.value = "";
    render();
}

function toggle(id){
    const task = tasks.find((t) => t.id === id);
    if(task) task.done = !task.done;
    render();
}

function remove(id){
    tasks = tasks.filter((t) => t.id !== id);
    render();
}

function clearDone(){
    tasks = tasks.filter((t) => !t.done);
    render();
}

function setFilter(filter, btn){
    currentFilter = filter;

    document.querySelectorAll(".filter-btn").forEach((b) => {
        b.classList.remove("active");
    });
    btn.classList.add("active");

    render();
}

function render(){
    const list = document.getElementById("todo-list");
    const empty = document.getElementById("empty");

    const visible = tasks.filter((t) => {
        if(currentFilter === "active") return !t.done;
        if(currentFilter === "done") return t.done;
        return true;
    });

    if(visible.length === 0){
        list.innerHTML = "";
        empty.style.display = "block";
        empty.textContent = tasks.length === 0
            ? "No tasks yet - add one!"
            : "No tasks in this view.";
    } else{
        empty.style.display = "none";

        list.innerHTML = visible.map((t) => `
        <div class="todo-item ${t.done ? "done" : ""}">
            <input type="checkbox" ${t.done ? "checked" : ""} onchange="toggle(${t.id})"/>
            <span class="task-text">${escapeHtml(t.text)}</span>
            <button class="btn-delete" onclick="remove(${t.id})">x</button>
        </div>        
        `
        ).join("");
    }

    const remaining = tasks.filter((t) => !t.done).length;
    document.getElementById("subtitle").textContent =
        remaining === 1 ? "1 task remaining" : `${remaining} tasks remaining`;

    const completed = tasks.filter((t) => t.done).length;
    document.getElementById("count-label").textContent = 
        completed > 0 ? `${completed} completed` : "";
}


function escapeHtml(str){
    return str
        .replace(/&/g, "&amp;")
        .replace(/</g, "&lt;")
        .replace(/>/g, "&gt;")
        .replace(/"/g, "&quot;");
}

document.getElementById("task-input")-addEventListener("keydown", (e) => {
    if (e.key === "Enter") addTask();
});

render();