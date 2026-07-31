const title = document.querySelector("#title");
title.textContent = "کارهای امروز ";
const input = document.querySelector("#taskInput");
const button = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");
const _counter = document.querySelector("#counter");


function createTaskElement(taskText){

  const li = document.createElement("li");
  const check = document.createElement("span");
  check.textContent = "✓";
  check.classList.add("check");

  const span = document.createElement("span");
  span.textContent = taskText;
  span.classList.add("task-text");

  const deleteBtn = document.createElement("button");
  deleteBtn.textContent = "حذف";
  deleteBtn.classList.add("delete");

  const editBtn = document.createElement("button");
  editBtn.textContent = "ویرایش";
  editBtn.classList.add("edit");

  li.appendChild(check);
  li.appendChild(span);
  li.appendChild(editBtn);
  li.appendChild(deleteBtn);

  return li
    
}

function addTask(){
  const taskText = input.value
  if(!taskText.trim()){
    input.focus();
    return;
  }
  const task = createTaskElement(taskText)
  taskList.append(task)
  input.value = "";
  input.focus();
  counter();
}

const counter=()=>{
  _counter.textContent = `تعداد کارها: ${taskList.children.length}`;
}

function deleteTaskItem(taskItem){
  taskItem.remove();
  counter();
}

const toggleCompleted=(taskItem)=> taskItem.classList.toggle("completed");


function editTask(taskItem){
  
  const taskText = taskItem.querySelector(".task-text");
  if(!taskText)return;
  const currentText = taskText.textContent;
  const editInput = document.createElement("input");
  editInput.value = currentText;
  taskText.replaceWith(editInput);
  editInput.select();
  const savedChange = ()=> {
    if(!editInput.value.trim()){
      editInput.focus();
      return
    }
    const newSpan = document.createElement("span");
    newSpan.classList.add("task-text");
    newSpan.textContent = editInput.value;
    editInput.replaceWith(newSpan);
  }
  editInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter" ) {
      savedChange();
    }
  });
  editInput.addEventListener("blur",savedChange)  
}



input.addEventListener("keydown",(event)=>{
  if(event.key ==="Enter"){
    addTask();
  }
})

button.addEventListener("click", addTask)



taskList.addEventListener("click", (event) => {
  if (event.target.classList.contains("delete")) {
    const taskItem = event.target.closest("li");
    deleteTaskItem(taskItem);
  } else if (event.target.classList.contains("task-text")) {
    const taskItem = event.target.closest("li");
    toggleCompleted(taskItem);
  } else if (event.target.classList.contains("edit")) {
    const taskItem = event.target.closest("li");
    editTask(taskItem);
  }
});
