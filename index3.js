const validationInput = document.getElementById("validation-input");
const validationValue = document.querySelector(`input[data-length="6"]`);

validationInput.addEventListener("focusout", () => {
  if (validationInput.value.length <= 6) {
    validationInput.classList.add("valid");
    validationInput.classList.remove("invalid");
  } else if (validationInput.value.length > 6) {
    validationInput.classList.remove("valid");
    validationInput.classList.add("invalid");
  }
});
