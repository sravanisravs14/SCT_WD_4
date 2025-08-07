
function addTask() {
  const taskInput = document.getElementById('taskInput');
  const dateTimeInput = document.getElementById('taskDateTime');
  const taskList = document.getElementById('taskList');

  const taskText = taskInput.value.trim();
  const dateTime = dateTimeInput.value;

  if (taskText === '') {
    alert('Please enter a task!');
    return;
  }

  const li = document.createElement('li');

  const taskInfo = document.createElement('div');
  taskInfo.className = 'task-info';
  taskInfo.innerHTML = `<strong>${taskText}</strong><br><small>${dateTime}</small>`;

  const actions = document.createElement('div');
  actions.className = 'task-actions';

  const completeBtn = document.createElement('button');
  completeBtn.textContent = '✔';
  completeBtn.onclick = () => {
    taskInfo.classList.toggle('completed');
  };

  const editBtn = document.createElement('button');
  editBtn.textContent = '✏️';
  editBtn.onclick = () => {
    const newText = prompt('Edit task:', taskText);
    if (newText) {
      taskInfo.innerHTML = `<strong>${newText}</strong><br><small>${dateTime}</small>`;
    }
  };

  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = '🗑️';
  deleteBtn.onclick = () => li.remove();

  actions.appendChild(completeBtn);
  actions.appendChild(editBtn);
  actions.appendChild(deleteBtn);

  li.appendChild(taskInfo);
  li.appendChild(actions);
  taskList.appendChild(li);

  // Reset inputs
  taskInput.value = '';
  dateTimeInput.value = '';
}
