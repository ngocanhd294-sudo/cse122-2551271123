const tasks = [
  { title: "Đọc chương HTML5 cơ bản", done: true },
  { title: "Làm bài tập CSS Grid", done: false },
  { title: "Quay video OBS nộp bài", done: false },
];

const form = document.getElementById("task-form");
const input = document.getElementById("task-input");
const errorMessage = document.getElementById("task-error");
const list = document.getElementById("task-list");
const counter = document.getElementById("task-count");

function updateCount() {
  const remaining = tasks.filter((task) => !task.done).length;
  counter.textContent = `Còn ${remaining} việc chưa hoàn thành`;
}

function appendTask(task) {
  const item = document.createElement("li");
  item.classList.toggle("done", task.done);

  const label = document.createElement("label");
  label.className = "task-label";

  const checkbox = document.createElement("input");
  checkbox.type = "checkbox";
  checkbox.className = "o-kiem";
  checkbox.checked = task.done;

  const title = document.createElement("span");
  title.className = "ten-viec";
  title.textContent = task.title;

  const removeButton = document.createElement("button");
  removeButton.type = "button";
  removeButton.className = "nut-xoa";
  removeButton.textContent = "Xoá";
  removeButton.setAttribute("aria-label", `Xoá công việc: ${task.title}`);

  checkbox.addEventListener("change", () => {
    task.done = checkbox.checked;
    item.classList.toggle("done", task.done);
    updateCount();
  });

  removeButton.addEventListener("click", () => {
    const nextButton = item.nextElementSibling?.querySelector(".nut-xoa");
    const previousButton = item.previousElementSibling?.querySelector(".nut-xoa");

    tasks.splice(tasks.indexOf(task), 1);
    item.remove();
    updateCount();

    (nextButton || previousButton || input).focus();
  });

  label.append(checkbox, title);
  item.append(label, removeButton);
  list.append(item);
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const title = input.value.trim();

  if (title === "") {
    errorMessage.textContent = "Hãy nhập tên công việc.";
    input.setAttribute("aria-invalid", "true");
    input.focus();
    return;
  }

  const task = { title, done: false };

  tasks.push(task);
  appendTask(task);

  form.reset();
  errorMessage.textContent = "";
  input.removeAttribute("aria-invalid");
  input.focus();
  updateCount();
});

input.addEventListener("input", () => {
  errorMessage.textContent = "";
  input.removeAttribute("aria-invalid");
});

tasks.forEach(appendTask);
updateCount();