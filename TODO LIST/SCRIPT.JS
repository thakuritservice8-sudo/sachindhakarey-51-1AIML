function addTask() {
  let input = document.getElementById("taskInput");
  let taskText = input.value;

  if (taskText === "") {
    alert("Please write a task first!");
    return;
  }

  // 1. Create list item <li>
  let li = document.createElement("li");

  // 2. Create left side (checkbox + text)
  let leftDiv = document.createElement("div");
  leftDiv.className = "task-info";

  let checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.onclick = function () {
    span.classList.toggle("done");
  };

  let span = document.createElement("span");
  span.innerText = taskText;

  leftDiv.appendChild(checkbox);
  leftDiv.appendChild(span);

  // 3. Create right side (Up, Down, Delete buttons)
  let btnDiv = document.createElement("div");
  btnDiv.className = "btn-group";

  // Move Up Button
  let upBtn = document.createElement("button");
  upBtn.innerText = "Up";
  upBtn.onclick = function () {
    let prevTask = li.previousElementSibling;
    if (prevTask) {
      li.parentNode.insertBefore(li, prevTask);
    }
  };

  // Move Down Button
  let downBtn = document.createElement("button");
  downBtn.innerText = "Down";
  downBtn.onclick = function () {
    let nextTask = li.nextElementSibling;
    if (nextTask) {
      li.parentNode.insertBefore(nextTask, li);
    }
  };

  // Delete Button
  let delBtn = document.createElement("button");
  delBtn.innerText = "Delete";
  delBtn.className = "delete-btn";
  delBtn.onclick = function () {
    li.remove();
  };

  btnDiv.appendChild(upBtn);
  btnDiv.appendChild(downBtn);
  btnDiv.appendChild(delBtn);

  // 4. Put everything inside <li> and add to <ul>
  li.appendChild(leftDiv);
  li.appendChild(btnDiv);
  document.getElementById("taskList").appendChild(li);

  // Clear input box
  input.value = "";
}