const form = document.getElementById("register-form");
const fullName = document.getElementById("full-name");
const email = document.getElementById("email");
const password = document.getElementById("password");
const confirmPassword = document.getElementById("confirm-password");
const formStatus = document.getElementById("form-status");

const fields = [fullName, email, password, confirmPassword];
const emailPattern = /^[^\s@]+@(?:[a-z0-9](?:[a-z0-9-]*[a-z0-9])?\.)+[a-z]{2,}$/i;

const validators = {
  "full-name": () => {
    if (fullName.value.trim().length < 2) {
      return "Họ và tên phải có ít nhất 2 ký tự.";
    }

    return "";
  },

  email: () => {
    const value = email.value.trim();

    if (value === "") {
      return "Hãy nhập email.";
    }

    if (!emailPattern.test(value) || email.validity.typeMismatch) {
      return "Email không hợp lệ. Ví dụ: an.nv@tlu.edu.vn.";
    }

    return "";
  },

  password: () => {
    if (password.value.length < 6) {
      return "Mật khẩu phải có ít nhất 6 ký tự.";
    }

    return "";
  },

  "confirm-password": () => {
    if (confirmPassword.value === "") {
      return "Hãy xác nhận mật khẩu.";
    }

    if (confirmPassword.value !== password.value) {
      return "Mật khẩu xác nhận không khớp.";
    }

    return "";
  },
};

function validateField(field) {
  const error = validators[field.id]();
  const message = document.getElementById(`${field.id}-message`);
  const isValid = error === "";

  field.classList.toggle("ok", isValid);
  field.classList.toggle("loi", !isValid);
  field.setAttribute("aria-invalid", String(!isValid));

  message.classList.toggle("ok", isValid);
  message.classList.toggle("loi", !isValid);
  message.textContent = isValid ? "✓ Hợp lệ" : `✗ ${error}`;

  return isValid;
}

fields.forEach((field) => {
  field.addEventListener("input", () => {
    formStatus.textContent = "";
    validateField(field);

    const confirmationWasChecked = confirmPassword.hasAttribute("aria-invalid");

    if (
      field === password &&
      (confirmationWasChecked || confirmPassword.value !== "")
    ) {
      validateField(confirmPassword);
    }
  });
});

form.addEventListener("submit", (event) => {
  event.preventDefault();

  const invalidFields = fields.filter((field) => !validateField(field));

  if (invalidFields.length > 0) {
    formStatus.textContent = "";
    invalidFields[0].focus();
    return;
  }

  formStatus.textContent = "✓ Dữ liệu hợp lệ.";
});