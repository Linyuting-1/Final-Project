const themeButton = document.querySelector("#themeBtn");
const message = document.querySelector("#message");

function changeTheme() {
  document.body.classList.toggle("dark-mode");

  if (document.body.classList.contains("dark-mode")) {
    document.body.style.backgroundColor = "#f8c8dc";
    document.body.style.color = "#3a2a2f";
    message.textContent = "Pink theme is now stronger.";
  } else {
    document.body.style.backgroundColor = "#fff0f5";
    document.body.style.color = "#3a2a2f";
    message.textContent = "Soft pink theme is back.";
  }
}

if (themeButton) {
  themeButton.addEventListener("click", changeTheme);
}