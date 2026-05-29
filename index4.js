const sizeCntrl = document.getElementById("font-size-control");
const span = document.querySelector("span");

sizeCntrl.addEventListener("input", () => {
  span.style.fontSize = sizeCntrl.value + "px";
});
