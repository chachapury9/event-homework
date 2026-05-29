const redBtn = document.querySelector(`input[value="red"]`);
const whiteBtn = document.querySelector('input[value="white"]');
const greenBtn = document.querySelector('input[value="green"]');

redBtn.addEventListener("click", () => {
  document.body.style.backgroundColor = "red";
});

greenBtn.addEventListener("click", () => {
  document.body.style.backgroundColor = "green";
});

whiteBtn.addEventListener("click", () => {
  document.body.style.backgroundColor = "white";
});
