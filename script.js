const addBtn = document.getElementById("addBtn");
const todoInput = document.getElementById("todoInput");
const todoList = document.getElementById("todoList");

addBtn.addEventListener("click", addTodo);


todoInput.addEventListener("keypress", function (e) {
  if (e.key === "Enter") {
    addTodo();
  }
});

function addTodo(){
    const task= todoInput.value.trim();
    if(task === ""){
        alert("plese enter a task")
        return;
    }
    const li = document.createElement("li");
  li.textContent = task;
    
  li.addEventListener("click", () => {
    li.classList.toggle("completed");
  });

const deleteBtn = document.createElement("button");
deleteBtn.textContent = "❌";
 deleteBtn.style.marginLeft = "10px";
  deleteBtn.style.background = "transparent";
   deleteBtn.style.border = "none";
    deleteBtn.style.cursor = "pointer";


deleteBtn.addEventListener("click",(e)=>{
 e.stopPropagation();
 li.remove();
});

li.appendChild(deleteBtn);
  todoList.appendChild(li);
  
  todoInput.value = ""; 
}




