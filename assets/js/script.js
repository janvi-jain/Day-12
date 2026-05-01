function generatePassword() {
  const length = document.getElementById("length").value;
  const hasUpper = document.getElementById("uppercase").checked;
  const hasLower = document.getElementById("lowercase").checked;
  const hasNumber = document.getElementById("numbers").checked;
  const hasSymbol = document.getElementById("symbols").checked;

  const upper = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const lower = "abcdefghijklmnopqrstuvwxyz";
  const number = "0123456789";
  const symbol = "!@#$%^&*()_+";

  let chars = "";

  if (hasUpper) chars += upper;
  if (hasLower) chars += lower;
  if (hasNumber) chars += number;
  if (hasSymbol) chars += symbol;

  if (chars === "") {
    alert("Select at least one option!");
    return;
  }

  let password = "";
  for (let i = 0; i < length; i++) {
    password += chars.charAt(Math.floor(Math.random() * chars.length));
  }

  document.getElementById("password").value = password;

  checkStrength(password);
}

function checkStrength(password) {
  const bar = document.getElementById("strengthBar");
  const text = document.getElementById("strengthText");

  let strength = 0;

  if (password.length >= 8) strength++;
  if (/[A-Z]/.test(password)) strength++;
  if (/[0-9]/.test(password)) strength++;
  if (/[^A-Za-z0-9]/.test(password)) strength++;

  bar.className = "fill";

  if (strength <= 2) {
    bar.classList.add("weak");
    text.innerText = "Strength: Weak";
  } else if (strength === 3) {
    bar.classList.add("medium");
    text.innerText = "Strength: Medium";
  } else {
    bar.classList.add("strong");
    text.innerText = "Strength: Strong";
  }
}

function copyPassword() {
  const passwordField = document.getElementById("password");
  navigator.clipboard.writeText(passwordField.value);
  alert("Copied!");
}