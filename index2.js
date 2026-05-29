const inputName = document.getElementById("name-input");
const output = document.getElementById("name-output");

inputName.addEventListener("input", () => {
  output.textContent = inputName.value;
  if (inputName.value === "") {
    output.textContent = "незнайомець";
  }
});
