const form = document.getElementById("form-lich");
const dayInput = document.getElementById("input-day");
const monthInput = document.getElementById("input-month");
const yearInput = document.getElementById("input-year");

const yearOutput = document.getElementById("calendar-year");
const monthOutput = document.getElementById("calendar-month");
const dayOutput = document.getElementById("calendar-day");
const weekdayOutput = document.getElementById("calendar-weekday");
const greeting = document.getElementById("loi-chao");
const errorMessage = document.getElementById("form-error");

const weekdayFormatter = new Intl.DateTimeFormat("vi-VN", {
  weekday: "long",
});

function showCalendar(date) {
  yearOutput.textContent = date.getFullYear();
  monthOutput.textContent = `Tháng ${date.getMonth() + 1}`;
  dayOutput.textContent = date.getDate();
  weekdayOutput.textContent = weekdayFormatter.format(date);
}

function showGreeting() {
  const hour = new Date().getHours();

  if (hour < 12) {
    greeting.textContent = "Chào buổi sáng!";
  } else if (hour < 18) {
    greeting.textContent = "Chào buổi chiều!";
  } else {
    greeting.textContent = "Chào buổi tối!";
  }
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const day = dayInput.valueAsNumber;
  const month = monthInput.valueAsNumber;
  const year = yearInput.valueAsNumber;
  const date = new Date(year, month - 1, day);

  // Hàm tạo Date mặc định diễn giải các năm 0–99 thành 1900–1999.
  if (year < 100) {
    date.setFullYear(year, month - 1, day);
  }

  const sameDate =
    date.getFullYear() === year &&
    date.getMonth() === month - 1 &&
    date.getDate() === day;

  // Date tự chuyển ngày vượt giới hạn sang tháng tiếp theo.
  if (!sameDate) {
    errorMessage.textContent = "Ngày này không tồn tại. Hãy kiểm tra lại.";
    dayInput.focus();
    return;
  }

  errorMessage.textContent = "";
  showCalendar(date);
  showGreeting();
});

form.addEventListener("input", () => {
  errorMessage.textContent = "";
});

const today = new Date();

dayInput.value = today.getDate();
monthInput.value = today.getMonth() + 1;
yearInput.value = today.getFullYear();

showCalendar(today);
showGreeting();
