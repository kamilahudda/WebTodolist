// Ambil elemen DOM
const taskInput = document.getElementById('taskInput');
const addTaskBtn = document.getElementById('addTaskBtn');
const taskList = document.getElementById('taskList');

// Event klik tombol "Add Task"
addTaskBtn.addEventListener('click', addTask);

// Event tekan Enter di input
taskInput.addEventListener('keypress', function (e) {
  if (e.key === 'Enter') {
    addTask();
  }
});

// Fungsi tambah task
function addTask() {
  const taskText = taskInput.value.trim();

  if (taskText === '') {
    alert('Write down the assignment first.!');
    return;
  }

  // Buat elemen <li>
  const li = document.createElement('li');

  // Teks tugas
  const span = document.createElement('span');
  span.textContent = taskText;
  span.classList.add('task-text');

  // Container tombol
  const actions = document.createElement('div');
  actions.classList.add('task-actions');

  // Tombol complete
  const completeBtn = document.createElement('button');
  completeBtn.textContent = 'Complete';
  completeBtn.addEventListener('click', () => {
    span.classList.toggle('completed');
  });

  // Tombol delete
  const deleteBtn = document.createElement('button');
  deleteBtn.textContent = 'Delete';
  deleteBtn.addEventListener('click', () => {
    li.remove();
  });

  // Gabungkan tombol ke container
  actions.appendChild(completeBtn);
  actions.appendChild(deleteBtn);

  // Masukkan teks + tombol ke li
  li.appendChild(span);
  li.appendChild(actions);

  // Tambahkan ke ul
  taskList.appendChild(li);

  // Reset input
  taskInput.value = '';
}
