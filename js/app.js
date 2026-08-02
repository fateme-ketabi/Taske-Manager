let tasks= JSON.parse(localStorage.getItem("tasks") )|| [];

const title = document.querySelector("#title");
title.textContent = "کارهای امروز ";
const input = document.querySelector("#taskInput");
const button = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");
const _counter = document.querySelector("#counter");


function addTask(){
  const taskText = input.value
   if(!taskText.trim()){
   input.focus();
   return;
 }
  tasks.push({
    id : Date.now(),
    text: taskText ,
    completed : false
  })
  saveTasks();
  input.value = "";
  input.focus();
  counter();
  render();
}

function render(TaskArray=tasks){

 taskList.innerHTML = "";

 TaskArray.forEach((task)=>{

    const li = createTaskElement(task);
    taskList.append(li);

 });

}

function saveTasks(){
  localStorage.setItem("tasks", JSON.stringify(tasks));
}


function createTaskElement(task){

  const li = document.createElement("li");
  li.dataset.id = task.id;
    if(task.completed){
    li.classList.add("completed");
  }
  const check = document.createElement("span");
  check.textContent = "✓";
  check.classList.add("check");

  const span = document.createElement("span");
  span.textContent = task.text;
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

 
const counter=(TaskArray = tasks)=>{
  _counter.textContent = `تعداد کارها: ${TaskArray.length}`;
}



function deleteTaskItem(id){
  tasks = tasks.filter((task)=>{
    return task.id != id
  })
  counter();
  saveTasks();
  render();
}

function toggleCompleted(id){

  const task = tasks.find((task)=>{
    return task.id == id;
  });

  task.completed = !task.completed;
   
  saveTasks();
  render();

}



function editTask(id){
  const task = tasks.find((task)=>{
    return task.id == id
  })
  const taskItem = document.querySelector(`[data-id ="${id}"]`)
  const taskText = taskItem.querySelector(".task-text");
  if(!taskText)return;
  const editInput = document.createElement("input");
  editInput.value = task.text;
  taskText.replaceWith(editInput);
  editInput.select();

  const savedChange = ()=> {
    if(!editInput.value.trim()){
      editInput.focus();
      return
    }
      task.text= editInput.value
      saveTasks();
      render();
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

render();

taskList.addEventListener("click", (event) => {
  if (event.target.classList.contains("delete")) {
    const taskItem = event.target.closest("li");
    const id = taskItem.dataset.id
    deleteTaskItem(id);
  } else if (event.target.classList.contains("task-text")) {
    const taskItem = event.target.closest("li");
    const id = taskItem.dataset.id
    toggleCompleted(id);
  } else if (event.target.classList.contains("edit")) {
    const taskItem = event.target.closest("li");
    const id = taskItem.dataset.id
    editTask(id);
  }
});
