function addTask() {
  const input = document.getElementById("task");
  let task = input.value.trim();
  if (task === "") {
    return;
  }
  const li = document.createElement("li");
  li.textContent = task;



  const taskList = document.getElementById("taskList");
  taskList.appendChild(li);
  
  const editBtn = document.createElement("button")
  editBtn.appendChild(document.createTextNode("edit"))
  
  const deleteBtn = document.createElement("button")
  deleteBtn.appendChild(document.createTextNode("delete"))
  taskList.appendChild(editBtn)
  taskList.appendChild(deleteBtn)

  input.value = "";
}