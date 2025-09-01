const yesBtn = document.getElementById("yesBtn");
const noBtn  = document.getElementById("noBtn");
const overlay = document.getElementById("overlay");
const closeBtn = document.getElementById("closeBtn");
const buttonsBox = document.querySelector(".buttons");

yesBtn.addEventListener("click", () => {
  overlay.classList.remove("hidden");
});

closeBtn.addEventListener("click", () => {
  overlay.classList.add("hidden");
});

// Botão "não" fujão
function moverNao() {
  const box = buttonsBox.getBoundingClientRect();
  const maxX = Math.max(0, box.width - noBtn.offsetWidth);
  const maxY = Math.max(0, box.height - noBtn.offsetHeight);
  const x = Math.random() * maxX;
  const y = Math.random() * maxY;
  noBtn.style.position = "relative";
  noBtn.style.transform = `translate(${x}px, ${y}px)`;
}
noBtn.addEventListener("mouseenter", moverNao);
noBtn.addEventListener("touchstart", moverNao, {passive:true});
