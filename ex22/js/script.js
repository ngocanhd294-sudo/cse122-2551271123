const switchButton = document.getElementById("theme-switch");
const themeStatus = document.getElementById("theme-status");

switchButton.addEventListener("click", () => {
  const isDark = document.body.classList.toggle("toi");

  switchButton.setAttribute("aria-checked", String(isDark));
  themeStatus.textContent = isDark
    ? "Đây là giao diện ở chế độ Tối (đang bật)."
    : "Đây là giao diện ở chế độ Sáng.";
});