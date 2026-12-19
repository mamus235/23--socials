
const buttons = document.querySelectorAll(".like-btn");

buttons.forEach(button => {
  button.addEventListener("click", () => {
    button.classList.toggle("liked");

    if (button.classList.contains("liked")) {
      button.textContent = "❤️ Liked";
    } else {
      button.textContent = "♡ Like";
    }
  });
});

console.log("Welcome to 23 Social!");
