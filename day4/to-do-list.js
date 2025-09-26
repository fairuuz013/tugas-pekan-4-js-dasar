// ambil elemen
const inputBox = document.getElementById("input-box");
const prioritySelect = document.getElementById("priority");
const addBtn = document.getElementById("addBtn");
const listContainer = document.getElementById("list-container");
const clearAllBtn = document.getElementById("clearAll");

// load data pas halaman dibuka
window.onload = renderTasks;

// event tambah
addBtn.addEventListener("click", addTask);

// event hapus semua
clearAllBtn.addEventListener("click", () => {
  localStorage.removeItem("tasks");
  listContainer.innerHTML = "";
});

// fungsi tambah task
function addTask() {
  const taskText = inputBox.value.trim();
  const priority = prioritySelect.value;

  if (taskText === "") {
    alert("Task tidak boleh kosong!");
    return;
  }

  // waktu sekarang
  const now = new Date();
  const dateTime = now.toLocaleDateString() + " " + now.toLocaleTimeString();

  // object task
  const task = {
    text: taskText,
    priority: priority,
    date: dateTime,
    done: false,
  };

  // simpan ke localStorage
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];
  tasks.push(task);
  localStorage.setItem("tasks", JSON.stringify(tasks));

  // render ulang
  renderTasks();
  inputBox.value = "";
}

// render task
function renderTasks() {
  listContainer.innerHTML = "";
  let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

  tasks.forEach((task, index) => {
    const li = document.createElement("li");
    li.classList.add("task", task.priority); // kasih class prioritas

    li.innerHTML = `
      <input type="checkbox" ${task.done ? "checked" : ""} />
      <div class="info">
        <span style="text-decoration: ${task.done ? "line-through" : "none"}">
          ${task.text}
        </span>
        <div class="date">${task.date}</div>
      </div>
      <button class="delete-btn">❌</button>
    `;

    // checkbox event
    li.querySelector("input").addEventListener("change", (e) => {
      tasks[index].done = e.target.checked;
      localStorage.setItem("tasks", JSON.stringify(tasks));
      renderTasks();
    });

    // delete satu task
    li.querySelector(".delete-btn").addEventListener("click", () => {
      tasks.splice(index, 1);
      localStorage.setItem("tasks", JSON.stringify(tasks));
      renderTasks();
    });

    listContainer.appendChild(li);
  });
}
