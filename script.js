const taskList =
document.getElementById("taskList");

let total = 0;
let completed = 0;

function addTask(){

const task =
document.getElementById("taskInput").value;

const priority =
document.getElementById("priority").value;

const dueDate =
document.getElementById("dueDate").value;

if(task===""){

alert("Enter a task");

return;
}

const li =
document.createElement("li");

if(priority==="High")
li.classList.add("high");

if(priority==="Medium")
li.classList.add("medium");

if(priority==="Low")
li.classList.add("low");

li.innerHTML =

`
<div>

<h3>${task}</h3>

<p>
⭐ ${priority}
|
📅 ${dueDate}
</p>

</div>

<div>

<button onclick="completeTask(this)">
✅
</button>

<button
class="delete-btn"
onclick="deleteTask(this)">
🗑
</button>

</div>
`;

taskList.appendChild(li);

total++;

updateStats();

document.getElementById(
"taskInput").value="";
}

function completeTask(btn){

const task =
btn.parentElement.parentElement;

if(!task.classList.contains(
"completed")){

task.classList.add(
"completed");

completed++;

updateStats();
}
}

function deleteTask(btn){

const task =
btn.parentElement.parentElement;

if(task.classList.contains(
"completed")){

completed--;
}

task.remove();

total--;

updateStats();
}

function updateStats(){

document.getElementById(
"totalTasks").innerText =
total;

document.getElementById(
"completedTasks").innerText =
completed;

let progress = 0;

if(total>0){

progress =
(completed/total)*100;
}

document.getElementById(
"progressBar").style.width =
progress + "%";
}

setInterval(()=>{

document.getElementById(
"clock").innerHTML =
"🕒 " +
new Date()
.toLocaleTimeString();

},1000);

document.getElementById(
"searchInput")
.addEventListener("keyup",

function(){

const value =
this.value.toLowerCase();

const tasks =
document.querySelectorAll("li");

tasks.forEach(task=>{

task.style.display =
task.innerText
.toLowerCase()
.includes(value)

? "flex"

: "none";

});

});