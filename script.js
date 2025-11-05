const pixelWall = document.getElementById("pixel-wall");
const pixelForm = document.getElementById("pixel-form");
const logoInput = document.getElementById("logoUrl");
const linkInput = document.getElementById("linkUrl");

const ROWS = 500;
const COLS = 1000;

// Recupera i pixel salvati
let pixels = JSON.parse(localStorage.getItem("pixels")) || [];

// Se è la prima volta che si apre il sito, crea tutti i pixel vuoti
if (pixels.length === 0) {
  for (let i = 0; i < ROWS * COLS; i++) {
    pixels.push({ logo: null, link: null });
  }
}

for (let i = 0; i < ROWS * COLS; i++) {
  const div = document.createElement("div");
  div.classList.add("pixel");
  div.dataset.index = i;

  // Rende il pixel cliccabile (funziona anche da telefono)
  div.addEventListener("click", () => {
    if (pixels[i].link) {
      window.open(pixels[i].link, "_blank");
    } else {
      selectPixel(div);
    }
  });

  pixelWall.appendChild(div);
  updatePixel(div, pixels[i]);
}

let selectedPixel = null;

function selectPixel(div) {
  const index = div.dataset.index;
  selectedPixel = pixels[index];

  alert("Hai selezionato il pixel numero: " + index);

  const logo = prompt("Inserisci URL del logo:");
  const link = prompt("Inserisci link cliccabile:");

  if (logo) selectedPixel.logo = logo;
  if (link) selectedPixel.link = link;

  updatePixel(div, selectedPixel);

  localStorage.setItem("pixels", JSON.stringify(pixels));
  updateFreePixelCounter();
}

function updatePixel(div, pixel) {
  if (pixel.logo) {
    div.style.background = `url(${pixel.logo}) no-repeat center`;
    div.style.backgroundSize = `contain`;
    div.classList.remove("free");
  } else {
    div.style.background = "#ddd";
    div.classList.add("free");
  }

  div.classList.add("flash");
  setTimeout(() => div.classList.remove("flash"), 500);
}

pixelForm.addEventListener("submit", function (e) {
  e.preventDefault();
  const logo = logoInput.value.trim();
  const link = linkInput.value.trim();

  if (!logo || !link) {
    alert("Devi inserire sia logo che link!");
    return;
  }

  const freePixelIndex = pixels.findIndex(p => !p.logo && !p.link);
  if (freePixelIndex === -1) {
    alert("Tutti i pixel sono già occupati!");
    return;
  }

  pixels[freePixelIndex].logo = logo;
  pixels[freePixelIndex].link = link;

  const div = document.querySelector(`.pixel[data-index="${freePixelIndex}"]`);
  updatePixel(div, pixels[freePixelIndex]);

  alert("Hai acquistato il pixel numero: " + freePixelIndex);

  localStorage.setItem("pixels", JSON.stringify(pixels));
  updateFreePixelCounter();

  logoInput.value = "";
  linkInput.value = "";
});

function updateFreePixelCounter() {
  const freeCount = pixels.filter(p => !p.logo && !p.link).length;
  const counter = document.getElementById("free-pixels");
  if (counter) counter.textContent = freeCount.toLocaleString("it-IT");
}

// ✅ Mostra il contatore appena la pagina è caricata
updateFreePixelCounter();

// ✅ Permette lo scroll sul telefono
document.body.style.overflow = "auto";
