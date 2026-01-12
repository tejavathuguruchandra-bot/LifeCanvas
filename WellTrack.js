const habitForm = document.getElementById("habitForm"); 
const habitList = document.getElementById("habitList"); 
const progressText = document.getElementById("progressText"); 
const progressFill = document.getElementById("progressFill"); 
const themeToggle = document.getElementById("themeToggle"); 
let habits = JSON.parse(localStorage.getItem("habits")) || []; 

function renderHabits() { 
habitList.innerHTML = ""; 
habits.forEach((habit, index) => { 
const card = document.createElement("div"); 
card.className = `habit-card ${habit.completed ? "completed" : ""}`; 
card.innerHTML = ` 
<h4>${habit.name}</h4> 
<p>Category: ${habit.category}</p> 
<div class="habit-actions"> 
<button class="complete-btn"> 
${habit.completed ? "Undo" : "Complete"} 
</button> 
<button class="delete-btn">Delete</button> 
</div> 
`; 
card.querySelector(".complete-btn").addEventListener("click", () => { 
habits[index].completed = !habits[index].completed; 
saveAndRender(); 
}); 
card.querySelector(".delete-btn").addEventListener("click", () => { 
habits.splice(index, 1); 
saveAndRender(); 
}); 
habitList.appendChild(card); 
}); 
updateProgress(); 
} 
/* UPDATE PROGRESS */ 
function updateProgress() { 
const completed = habits.filter(h => h.completed).length; 
const total = habits.length; 
progressText.textContent = `Completed: ${completed} / ${total}`; 
progressFill.style.width = total === 0 ? "0%" : `${(completed / total) * 100}%`; 
} 

function saveAndRender() { 
localStorage.setItem("habits", JSON.stringify(habits)); 
renderHabits(); 
} 

habitForm.addEventListener("submit", (e) => { 
e.preventDefault(); 
const name = document.getElementById("habitName").value; 
const category = document.getElementById("habitCategory").value; 
habits.push({ 
name, 
category, 

completed: false 
}); 

habitForm.reset(); 
saveAndRender(); 
}); 
/* THEME TOGGLE */ 
themeToggle.addEventListener("click", () => { 
document.body.classList.toggle("dark"); 
}); 
/* INITIAL LOAD */ 
renderHabits(); 