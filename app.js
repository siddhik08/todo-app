let addBtn = document.getElementById("addBtn");
let input = document.getElementById("taskInput");
let taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);
input.addEventListener("keypress", function(e){
    if(e.key === "Enter"){
        addTask();
    }
});

function addTask(){
    let text = input.value.trim();
    if(text === "") return;

    let li = document.createElement("li");

    // Task text
    let span = document.createElement("span");
    span.innerText = text;

    // Mark complete
    span.addEventListener("click", function(){
        li.classList.toggle("completed");
    });

    // Delete button
    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.onclick = () => li.remove();

    li.appendChild(span);
    li.appendChild(delBtn);

    taskList.appendChild(li);
    input.value = "";
}

// Filter function
function filterTasks(type){
    let tasks = document.querySelectorAll("li");

    tasks.forEach(task => {
        if(type === "all"){
            task.style.display = "flex";
        }
        else if(type === "completed"){
            task.style.display = task.classList.contains("completed") ? "flex" : "none";
        }
        else{
            task.style.display = !task.classList.contains("completed") ? "flex" : "none";
        }
    });
}