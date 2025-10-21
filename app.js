const hex = document.getElementById("hex");
const generateBtn = document.querySelector(".generated-button");

const hexCode = "0123456789ABCDEF";

generateBtn.addEventListener("click", function () {
  const color = generatedHexColor();
  document.body.style.backgroundColor = color;
  hex.textContent = color;
});

function generatedHexColor() {
  let result = "";
  for (let i = 0; i < 6; i++) {
    result += hexCode.charAt(Math.floor(Math.random() * hexCode.length));
  }
  return "#" + result;
}
