const input = document.getElementById("taskInput");
const addBtn = document.getElementById("addBtn");
const taskList = document.getElementById("taskList");

addBtn.addEventListener("click", function(){

    if(input.value.trim() === ""){
        alert("Please enter a task.");
        return;
    }

    const li = document.createElement("li");

    li.textContent = input.value;

    
    li.addEventListener("click", function(){
        li.classList.toggle("completed");
    });

  
    const deleteBtn = document.createElement("button");

    deleteBtn.textContent = "Delete";
    deleteBtn.className = "deleteBtn";

    deleteBtn.addEventListener("click", function(event){
        event.stopPropagation();
        li.remove();
    });

    li.appendChild(deleteBtn);

    taskList.appendChild(li);

    input.value="";

});