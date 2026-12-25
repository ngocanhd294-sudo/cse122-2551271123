const form = document.getElementById("frmClb");
const result = document.getElementById("ketQua");

function hideResult() {
  result.classList.add("d-none");
  result.textContent = "";
}

form.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!form.checkValidity()) {
    hideResult();
    return;
  }

  const data = new FormData(form);
  const name = data.get("hoTen").trim();
  const studentId = data.get("maSv").trim();
  const className = data.get("lop");
  const skill = data.get("kn");

  result.classList.remove("d-none");
  result.textContent = `Đăng ký thành công: ${name} (${studentId} – ${className}) | Kỹ năng: ${skill}`;
});

form.addEventListener("input", hideResult);
form.addEventListener("reset", hideResult);