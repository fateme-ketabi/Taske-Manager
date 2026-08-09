
const title = document.querySelector("#title");
title.textContent = "کارهای امروز ";
const input = document.querySelector("#taskInput");
const button = document.querySelector("#addBtn");
const taskList = document.querySelector("#taskList");
const _counter = document.querySelector("#counter");
const modeBtn = document.querySelector("#btnmode");
const body = document.querySelector("body");
const Btns = document.querySelector("#Btns");
const searchInput = document.querySelector("#searchInput")


let tasks= JSON.parse(localStorage.getItem("tasks") ) || [];
let mode= JSON.parse(localStorage.getItem("changeMode")) || {
  name : "editmode" ,
  dark : false
} 

function changeMode(mode){
  if(mode.dark){
    body.classList.add("dark")
    modeBtn.textContent="Dark Mode 🌙"
  }else{
    
    body.classList.remove("dark")
    modeBtn.textContent="Light Mode ☀️"

  
  }
}

function saveTasks(){
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function saveMode(){
   
  localStorage.setItem("changeMode" , JSON.stringify(mode));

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


function render(TaskArray=tasks){

 taskList.innerHTML = "";

 TaskArray.forEach((task)=>{

    const li = createTaskElement(task);
    taskList.append(li);
 },
);

}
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

function togglemode(){

  mode.dark = !mode.dark   

  changeMode(mode);
  saveMode();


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

let currenFilter = "all" ;

function filterTask(type){
 
  currenFilter = type
  
  if(currenFilter==="completed"){
    
    const filterTasks = tasks.filter((task)=>task.completed)
    render(filterTasks)
    counter(filterTasks)

  }if(currenFilter==="NotCompleted"){

    const filterTasks = tasks.filter((task)=> !task.completed)

    render(filterTasks)
    counter(filterTasks)

  }if(currenFilter==="all"){
    render(tasks)
    counter(tasks)
  }
}

function search (){

  if(currenFilter==="completed"){
      
  const filterTasks = tasks.filter((task)=>{
    return  task.text.includes(searchInput.value) && task.completed
  })
  render(filterTasks);
  counter(filterTasks);

}if(currenFilter==="NotCompleted"){
  
  const filterTasks = tasks.filter((task)=>{
    return  task.text.includes(searchInput.value) && !task.completed
  })
  render(filterTasks);
  counter(filterTasks);

}if(currenFilter==="all"){

  const filterTask= tasks.filter((task)=>{
    return  task.text.includes(searchInput.value)
  })

  render(filterTask)
  counter(filterTask)
}
}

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


input.addEventListener("keydown",(event)=>{
  if(event.key ==="Enter"){
    addTask();
  }
  
})

button.addEventListener("click", addTask)

modeBtn.addEventListener("click",togglemode)

Btns.addEventListener("click",(event)=>{
  if(event.target.id==="alltasks"){ 
    filterTask("all")
  }else if(event.target.id==="completedTask"){
    filterTask("completed");
  }else if(event.target.id==="NotCompletedTask"){
    filterTask("NotCompleted");
  }
})

searchInput.addEventListener("input",search)

counter();
render();
searchInput.value=''
changeMode(mode);