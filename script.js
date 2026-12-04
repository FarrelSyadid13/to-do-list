const taskInput = document.getElementById('taskInput');
const addBtn = document.getElementById('addTaskButton');
const errorMsg = document.getElementById('errorMessage');
const taskList = document.getElementById('taskList');
const taskCounter = document.getElementById('taskCount');


function saveTasks() {
  const tasks = [];
  document.querySelectorAll('#taskList li').forEach((li) => {
    tasks.push({
      text: li.querySelector('.task-text').textContent,
      completed: li.classList.contains('completed')
    });
  });
  localStorage.setItem('todoTasks', JSON.stringify(tasks));
}


function updateCounter() {
  const totalTasks = taskList.children.length;
  const completedTasks = document.querySelectorAll('#taskList li.completed').length;
  taskCounter.textContent = `${completedTasks} from ${totalTasks} tasks completed`;
}


function createTaskElement(taskText, isCompleted = false) {
  const li = document.createElement('li');
  if (isCompleted) {
    li.classList.add('completed');
  }

  const taskLeft = document.createElement('div');
  taskLeft.className = 'task-left';

  const checkbox = document.createElement('input');
  checkbox.type = 'checkbox';
  checkbox.checked = isCompleted;

  const span = document.createElement('span');
  span.className = 'task-text';
  span.textContent = taskText;

 
  checkbox.addEventListener('change', function () {
    li.classList.toggle('completed', checkbox.checked);
    updateCounter();
    saveTasks(); 
  });

  taskLeft.appendChild(checkbox);
  taskLeft.appendChild(span);


  const deleteBtn = document.createElement('button');
  deleteBtn.className = 'delete-btn';
  deleteBtn.textContent = 'Delete';


  deleteBtn.addEventListener('click', function () {
    li.remove();
    updateCounter();
    saveTasks(); 
  });

  li.appendChild(taskLeft);
  li.appendChild(deleteBtn);
  taskList.appendChild(li);
}


function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === '') {
    errorMsg.style.display = 'block';
    return;
  }

  errorMsg.style.display = 'none';

  createTaskElement(taskText, false);
  taskInput.value = '';
  updateCounter();
  saveTasks();
}


function loadTasks() {
  const savedTasks = JSON.parse(localStorage.getItem('todoTasks')) || [];
  savedTasks.forEach((task) => {
    createTaskElement(task.text, task.completed);
  });
  updateCounter();
}


addBtn.addEventListener('click', addTask);
taskInput.addEventListener('keypress', function (e) {
  if (e.key === 'Enter') {
    addTask();
  }
});


loadTasks();