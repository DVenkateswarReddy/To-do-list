const taskInput = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", addTask);

function addTask() {
  const taskText = taskInput.value.trim();

  if(taskText === ""){
    alert("Please enter a task!");
    return;
  }

  // Create list item
  const li = document.createElement("li");

  li.innerHTML = `
    <span>${taskText}</span>
    <button class="delete-btn">Delete</button>
  `;

  // Mark task as completed
  li.addEventListener("click", function(e){
    if(e.target.tagName !== "BUTTON"){
      li.classList.toggle("completed");
    }
  });

  // Delete task
  li.querySelector("button").addEventListener("click", function(){
    li.remove();
  });

  taskList.appendChild(li);

  taskInput.value = "";
}