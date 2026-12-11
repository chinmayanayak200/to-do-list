const inputBox = document.getElementById("input-box");
const addBtn = document.getElementById("add-btn");
const listContainer = document.getElementById("list-container");

function addTask() {
  const taskText = inputBox.value.trim();
  
  if (taskText === "") {
    alert("Please enter a task!");
    return;
  }

  const li = document.createElement("li");
  li.textContent = taskText;

  const span = document.createElement("span");
  span.innerHTML = "\u00d7"; // Multiplication sign (×) for delete
  li.appendChild(span);

  listContainer.appendChild(li);
  inputBox.value = "";
  saveData();
}

// Add task on button click or Enter key
addBtn.addEventListener("click", addTask);
inputBox.addEventListener("keypress", (e) => {
  if (e.key === "Enter") addTask();
});

// Toggle check or delete task using event delegation
listContainer.addEventListener("click", (e) => {
  if (e.target.tagName === "LI") {
    e.target.classList.toggle("checked");
    saveData();
  } else if (e.target.tagName === "SPAN") {
    e.target.parentElement.remove();
    saveData();
  }
});

// Save and load tasks from localStorage
function saveData() {
  localStorage.setItem("todoData", listContainer.innerHTML);
}

function loadData() {
  const saved = localStorage.getItem("todoData");
  if (saved) {
    listContainer.innerHTML = saved;
  }
}

loadData();