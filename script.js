let reminders = [];

function addReminder() {
  const title = document.getElementById("title").value;
  const category = document.getElementById("category").value;
  const priority = document.getElementById("priority").value;
  const description = document.getElementById("description").value;
  const date = document.getElementById("date").value;
  const time = document.getElementById("time").value;
  const repeat = document.getElementById("repeat").value;

  if (title === "") {
    alert("Title is required");
    return;
  }

  const reminder = {
    title,
    category,
    priority,
    description,
    date,
    time,
    repeat,
    status: "Pending",
  };

  reminders.push(reminder);
  renderAll();
  document.getElementById("reminderForm").reset();
}

function getPriorityClass(priority) {
  if (priority === "High") return "high";
  if (priority === "Medium") return "medium";
  return "low";
}

function renderAll() {
  renderList();
  renderTable();
}

function renderList() {
  let html = "";

  reminders.forEach((r, index) => {
    html += `
        <div class="reminder-card ${getPriorityClass(r.priority)} ${
      r.status === "Done" ? "done" : ""
    }">
            <strong>${r.title}</strong><br>
            Category: ${r.category}<br>
            Priority: ${r.priority}<br>
            Date & Time: ${r.date || "-"} ${r.time || "-"}<br>
            Repeat: ${r.repeat}<br>
            Status: ${r.status}<br>

            <div class="actions">
                <button class="btn" onclick="toggleStatus(${index})">
                    ${r.status === "Pending" ? "Done" : "Undo"}
                </button>
                <button class="btn" onclick="deleteReminder(${index})">Delete</button>
            </div>
        </div>`;
  });

  document.getElementById("listView").innerHTML = html;
}

function renderTable() {
  let html = `
    <table class="table">
        <tr>
            <th>Title</th>
            <th>Category</th>
            <th>Date</th>
            <th>Time</th>
            <th>Priority</th>
            <th>Repeat</th>
            <th>Status</th>
            <th>Actions</th>
        </tr>`;

  reminders.forEach((r, index) => {
    html += `
        <tr class="${getPriorityClass(r.priority)}">
            <td>${r.title}</td>
            <td>${r.category}</td>
            <td>${r.date || "-"}</td>
            <td>${r.time || "-"}</td>
            <td>${r.priority}</td>
            <td>${r.repeat}</td>
            <td>${r.status}</td>
            <td>
                <button class="btn" onclick="toggleStatus(${index})">
                    ${r.status === "Pending" ? "Done" : "Undo"}
                </button>
                <button class="btn" onclick="deleteReminder(${index})">Delete</button>
            </td>
        </tr>`;
  });

  html += "</table>";
  document.getElementById("tableView").innerHTML = html;
}

function toggleStatus(index) {
  reminders[index].status =
    reminders[index].status === "Pending" ? "Done" : "Pending";
  renderAll();
}

function deleteReminder(index) {
  reminders.splice(index, 1);
  renderAll();
}

function showList() {
  document.getElementById("listView").classList.remove("hidden");
  document.getElementById("tableView").classList.add("hidden");
}

function showTable() {
  document.getElementById("listView").classList.add("hidden");
  document.getElementById("tableView").classList.remove("hidden");
}
