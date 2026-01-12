const taskForm = document.getElementById("taskForm"); 
const taskInput = document.getElementById("taskInput"); 
const taskList = document.getElementById("taskList"); 
const progressText = document.getElementById("progressText"); 
const progressFill = document.getElementById("progressFill"); 
const themeToggle = document.getElementById("themeToggle"); 
let tasks = JSON.parse(localStorage.getItem("tasks")) || []; 
/* RENDER TASKS */ 
function renderTasks() { 
taskList.innerHTML = ""; 
tasks.forEach((task, index) => { 
const div = document.createElement("div"); 
div.className = `task ${task.completed ? "completed" : ""}`; 
div.innerHTML = ` 
<span>${task.text}</span> 
<div> 
<button class="complete">${task.completed ? "Undo" : "Done"}</button> 
<button class="delete">Delete</button> 
</div> 

 
    `; 
 
    div.querySelector(".complete").addEventListener("click", () => { 
      tasks[index].completed = !tasks[index].completed; 
      saveAndRender(); 
    }); 
 
    div.querySelector(".delete").addEventListener("click", () => { 
      tasks.splice(index, 1); 
      saveAndRender(); 
    }); 
 
    taskList.appendChild(div); 
  }); 
  updateProgress(); 
} 
 
/* UPDATE PROGRESS */ 
function updateProgress() { 
  const completed = tasks.filter(t => t.completed).length; 
  const total = tasks.length; 
  progressText.textContent = `Completed: ${completed} / ${total}`; 
  progressFill.style.width = total === 0 ? "0%" : `${(completed / total) * 100}%`; 
} 
 
/* SAVE */ 
function saveAndRender() { 
  localStorage.setItem("tasks", JSON.stringify(tasks)); 
  renderTasks(); 
} 
 
/* ADD TASK */ 
taskForm.addEventListener("submit", e => { 
  e.preventDefault(); 
  tasks.push({ 
    text: taskInput.value, 
    completed: false 
  }); 
  taskInput.value = ""; 
  saveAndRender(); 
}); 
 
/* THEME */ 
themeToggle.addEventListener("click", () => { 
document.body.classList.toggle("dark"); 
}); 
/* INITIAL */ 
renderTasks();