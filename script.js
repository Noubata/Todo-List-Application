

const deletetask = document.querySelector("#list-of-tasks ul")
deletetask.addEventListener("click", (event)=>{
    if(event.target.className == "delete"){
        const toDelete = event.target.parentElement
        toDelete.remove()
    }
})

const addTask = document.getElementById("add-task")
const input = document.getElementById("input")

addTask.addEventListener("submit", (event)=>{
    event.preventDefault()
    const li = document.createElement("li")
    const span1 = document.createElement("span")
    const span2 = document.createElement("span")

    span1.className = "name"
    span2.className = "delete"

    span1.textContent = input.value
    span2.textContent = "delete"

    li.appendChild(span1)
    li.appendChild(span2)

    const ul = document.querySelector("ul")
    ul.appendChild(li)
    input.value = ""
                                            
}) 

const searchTask = document.getElementById("searching")
const searchInput = document.querySelectorAll("#list-of-tasks li")

searchTask.addEventListener("keyup", (event)=>{
    const value = event.target.value.toLowerCase();
    console.log(typeof event.target.value, event.target.value)

    searchInput.forEach(task =>{
        const title = task.querySelector(".name").textContent.toLowerCase()
        task.style.display = title.includes(value) 
        ? "list-item" 
        : "none"
    })

})
const viewButton = document.getElementById("toggleTasks");
const taskSection = document.getElementById("list-of-tasks");

viewButton.addEventListener("click", () => {
    taskSection.classList.toggle("hidden");

    viewButton.textContent = taskSection.classList.contains("hidden")
        ? "View My Tasks"
        : "Hide Tasks";
});

function getTasks() {
    return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveTask(text) {
    const tasks = getTasks();
    tasks.push(text);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}

function loadTasks() {
    getTasks().forEach(addTask);
}

function removeTask(text) {
    const tasks = getTasks().filter(t => t !== text);
    localStorage.setItem("tasks", JSON.stringify(tasks));
}


