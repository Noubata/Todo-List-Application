

// const deletetask = document.querySelector("#list-of-tasks ul")
// deletetask.addEventListener("click", (event)=>{
//     if(event.target.className == "delete"){
//         const toDelete = event.target.parentElement
//         toDelete.remove()
//     }
// })

// const addTask = document.getElementById("add-task")
// const input = document.getElementById("input")

// addTask.addEventListener("submit", (event)=>{
//     event.preventDefault()
//     const li = document.createElement("li")
//     const span1 = document.createElement("span")
//     const span2 = document.createElement("span")

//     span1.className = "name"
//     span2.className = "delete"

//     span1.textContent = input.value
//     span2.textContent = "delete"

//     li.appendChild(span1)
//     li.appendChild(span2)

//     const ul = document.querySelector("ul")
//     ul.appendChild(li)
//     input.value = ""
                                            
// }) 

// const searchTask = document.getElementById("searching")
// const searchInput = document.querySelectorAll("#list-of-tasks li")

// searchTask.addEventListener("keyup", (event)=>{
//     const value = event.target.value.toLowerCase();
//     console.log(typeof event.target.value, event.target.value)

//     searchInput.forEach(task =>{
//         const title = task.querySelector(".name").textContent.toLowerCase()
//         task.style.display = title.includes(value) 
//         ? "list-item" 
//         : "none"
//     })

// })
// const viewButton = document.getElementById("toggleTasks");
// const taskSection = document.getElementById("list-of-tasks");

// viewButton.addEventListener("click", () => {
//     taskSection.classList.toggle("hidden");

//     viewButton.textContent = taskSection.classList.contains("hidden")
//         ? "View My Tasks"
//         : "Hide Tasks";
// });

// function getTasks() {
//   return JSON.parse(localStorage.getItem("tasks")) || [];
// }

// function saveTask(text) {
//   const tasks = getTasks();
//   tasks.push({ id: Date.now(), text });
//   localStorage.setItem("tasks", JSON.stringify(tasks));
// }

// function loadTasks() {
//   getTasks().forEach(task => addTask(task));
// }

// function removeTask(id) {
//   const tasks = getTasks().filter(task => task.id !== id);
//   localStorage.setItem("tasks", JSON.stringify(tasks));
// }
// function getTasks() {
//   return JSON.parse(localStorage.getItem("tasks")) || [];
// }

// function saveTasks(tasks) {
//   localStorage.setItem("tasks", JSON.stringify(tasks));
// }

// function addTaskToDOM(task) {
//   const li = document.createElement("li");
//   li.textContent = task.text;

//   const btn = document.createElement("button");
//   btn.textContent = "❌";

//   btn.onclick = () => removeTask(task.id);

//   li.appendChild(btn);
//   document.getElementById("list-of-tasks").appendChild(li);
// }

// function addTask() {
//   const input = document.getElementById("input");
//   const text = input.value.trim();
//   if (!text) return;

//   const tasks = getTasks();
//   const task = { id: Date.now(), text };

//   tasks.push(task);
//   saveTasks(tasks);
//   addTaskToDOM(task);

//   input.value = "";
// }

// function loadTasks() {
//   document.getElementById("list-of-tasks").innerHTML = "";
//   getTasks().forEach(addTaskToDOM);
// }

// function removeTask(id) {
//   const tasks = getTasks().filter(task => task.id !== id);
//   saveTasks(tasks);
//   loadTasks();
// }

// document.getElementById("addBtn").onclick = addTask;
// window.onload = loadTasks;


// ---------- ELEMENTS ----------
const taskSection = document.getElementById("list-of-tasks");
const ul = document.querySelector("#list-of-tasks ul");
const addForm = document.getElementById("add-task");
const input = document.getElementById("input");
const searchInput = document.getElementById("searching");
const viewButton = document.getElementById("toggleTasks");

// ---------- LOCAL STORAGE ----------
function getTasks() {
  return JSON.parse(localStorage.getItem("tasks")) || [];
}

function saveTasks(tasks) {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

// ---------- RENDER ----------
function createTaskElement(text) {
  const li = document.createElement("li");

  const spanName = document.createElement("span");
  spanName.className = "name";
  spanName.textContent = text;

  const spanDelete = document.createElement("span");
  spanDelete.className = "delete";
  spanDelete.textContent = "delete";

  li.append(spanName, spanDelete);
  return li;
}

function loadTasks() {
  ul.innerHTML = "";
  getTasks().forEach(text => {
    ul.appendChild(createTaskElement(text));
  });
}

// ---------- ADD TASK ----------
addForm.addEventListener("submit", error => {
  error.preventDefault();

  const text = input.value.trim();
  if (!text) return;

  const tasks = getTasks();
  tasks.push(text);
  saveTasks(tasks);

  ul.appendChild(createTaskElement(text));
  input.value = "";
});

// ---------- DELETE TASK ----------
ul.addEventListener("click", e => {
  if (e.target.className === "delete") {
    const li = e.target.parentElement;
    const text = li.querySelector(".name").textContent;

    li.remove();

    const tasks = getTasks().filter(t => t !== text);
    saveTasks(tasks);
  }
});

// ---------- SEARCH ----------
searchInput.addEventListener("keyup", e => {
  const value = e.target.value.toLowerCase();

  document.querySelectorAll("#list-of-tasks li").forEach(task => {
    const title = task.querySelector(".name").textContent.toLowerCase();
    task.style.display = title.includes(value) ? "list-item" : "none";
  });
});

// ---------- VIEW / HIDE ----------
viewButton.addEventListener("click", () => {
  taskSection.classList.toggle("hidden");
  viewButton.textContent = taskSection.classList.contains("hidden")
    ? "View My Tasks"
    : "Hide Tasks";
});

// ---------- INIT ----------
window.addEventListener("DOMContentLoaded", loadTasks);