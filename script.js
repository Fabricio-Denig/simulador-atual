const form = document.getElementById("leadForm");
const phoneInput = document.getElementById("telefone");
const toast = document.getElementById("toast");

function showToast(message) {
  toast.textContent = message;
  toast.classList.add("is-visible");

  clearTimeout(showToast.timeout);
  showToast.timeout = setTimeout(() => {
    toast.classList.remove("is-visible");
  }, 3200);
}

function formatPhone(value) {
  const digits = value.replace(/\D/g, "").slice(0, 11);

  if (digits.length <= 10) {
    return digits
      .replace(/^(\d{0,2})/, "($1")
      .replace(/^(\(\d{2})(\d{0,4})/, "$1) $2")
      .replace(/(\d{4})(\d{0,4})$/, "$1-$2")
      .replace(/\(\) /, "")
      .replace(/-$/, "");
  }

  return digits
    .replace(/^(\d{0,2})/, "($1")
    .replace(/^(\(\d{2})(\d{0,5})/, "$1) $2")
    .replace(/(\d{5})(\d{0,4})$/, "$1-$2")
    .replace(/\(\) /, "")
    .replace(/-$/, "");
}

function setError(input, message) {
  const field = input.closest(".field");
  const control = field.querySelector(".field__control");
  const error = field.querySelector(".field__error");

  control.classList.add("is-invalid");
  error.textContent = message;
}

function clearError(input) {
  const field = input.closest(".field");
  const control = field.querySelector(".field__control");
  const error = field.querySelector(".field__error");

  control.classList.remove("is-invalid");
  error.textContent = "";
}

function validateName(input) {
  const value = input.value.trim();

  if (value.length < 3) {
    setError(input, "Digite seu nome completo.");
    return false;
  }

  clearError(input);
  return true;
}

function validatePhone(input) {
  const digits = input.value.replace(/\D/g, "");

  if (digits.length < 10) {
    setError(input, "Digite um telefone válido.");
    return false;
  }

  clearError(input);
  return true;
}

function validateSelect(input, message) {
  if (!input.value) {
    setError(input, message);
    return false;
  }

  clearError(input);
  return true;
}

if (phoneInput) {
  phoneInput.addEventListener("input", (event) => {
    event.target.value = formatPhone(event.target.value);
  });
}

function validateEmail(input) {
  const value = input.value.trim();

  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!regex.test(value)) {
    setError(input, "Digite um e-mail válido.");
    return false;
  }

  clearError(input);
  return true;
}

if (form) {
  const nameInput = form.querySelector("#nome");
  const emailInput = form.querySelector("#email");
  const valueInput = form.querySelector("#valor");

  [nameInput, phoneInput, emailInput, valueInput].forEach((input) => {
    input.addEventListener("input", () => clearError(input));
    input.addEventListener("change", () => clearError(input));
  });

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const isNameValid = validateName(nameInput);
    const isPhoneValid = validatePhone(phoneInput);
    const isEmailValid = validateEmail(emailInput);
    const isValueValid = validateSelect(valueInput, "Selecione o valor desejado.");

    if (!isNameValid || !isPhoneValid || !isEmailValid || !isValueValid) {
      showToast("Revise os campos destacados para continuar.");
      return;
    }

    const payload = {
      nome: nameInput.value.trim(),
      telefone: phoneInput.value.trim(),
      email: emailInput.value.trim(),
      valor: valueInput.value
    };

    console.log("Lead capturado:", payload);
    showToast("Simulação enviada com sucesso.");

    form.reset();
    [nameInput, phoneInput, emailInput, valueInput].forEach((input) => clearError(input));
  });
}