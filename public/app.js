function setToken(token) {
  localStorage.setItem("token", token);
}
function getToken() {
  return localStorage.getItem("token");
}
function clearToken() {
  localStorage.removeItem("token");
}

async function register() {
  const name = document.getElementById("rname").value;
  const email = document.getElementById("remail").value;
  const password = document.getElementById("rpass").value;

  const res = await fetch("/api/users/register", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, email, password })
  });

  const data = await res.json();
  document.getElementById("regMsg").innerText =
    res.ok ? "Registered ✅ Now login" : (data.message || "Register failed");
}

async function login() {
  const email = document.getElementById("email").value;
  const password = document.getElementById("password").value;

  const res = await fetch("/api/users/login", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ email, password })
  });

  const data = await res.json();

  if (res.ok) {
    setToken(data.token);
    document.getElementById("loginMsg").innerText = "Login successful ✅";
    loadTasks();
  } else {
    document.getElementById("loginMsg").innerText = data.message || "Login failed";
  }
}

async function createTask() {
  const title = document.getElementById("title").value;
  const description = document.getElementById("desc").value;

  const res = await fetch("/api/tasks", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: `Bearer ${getToken()}`
    },
    body: JSON.stringify({ title, description })
  });

  const data = await res.json();
  document.getElementById("taskMsg").innerText =
    res.ok ? "Task created ✅" : (data.message || "Error creating task");

  if (res.ok) loadTasks();
}

async function loadTasks() {
  const res = await fetch("/api/tasks", {
    headers: { Authorization: `Bearer ${getToken()}` }
  });

  const data = await res.json();
  const list = document.getElementById("taskList");
  list.innerHTML = "";

  if (!res.ok) {
    list.innerHTML = `<li>${data.message || "Unauthorized"}</li>`;
    return;
  }

  data.forEach(task => {
    const li = document.createElement("li");
    li.innerHTML = `
      <span>
        <b>${task.title}</b> - ${task.status || "pending"}
        <div class="small">${task.description || ""}</div>
      </span>
      <button onclick="deleteTask('${task._id}')">Delete</button>
    `;
    list.appendChild(li);
  });
}

async function deleteTask(id) {
  await fetch(`/api/tasks/${id}`, {
    method: "DELETE",
    headers: { Authorization: `Bearer ${getToken()}` }
  });
  loadTasks();
}

function logout() {
  clearToken();
  alert("Logged out ✅");
}