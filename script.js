const pixelWall = document.getElementById("pixel-wall");
const pixelForm = document.getElementById("pixel-form");
const logoInput = document.getElementById("logoUrl");
const linkInput = document.getElementById("linkUrl");

const ROWS = 500;   
const COLS = 1000;  

let pixels = JSON.parse(localStorage.getItem("pixels")) || [];

for (let i = 0; i < ROWS * COLS; i++) {
  const div = document.createElement("div");
  div.classList.add("pixel");
  div.dataset.index = i;

  div.addEventListener("click", () => {
    if (pixels[i] && pixels[i].link) {
      window.open(pixels[i].link, "_blank");
    } else {
      selectPixel(div);
    }
  });

  pixelWall.appendChild(div);

  if (!pixels[i]) {
    pixels[i] = { element: div, logo: null, link: null };
  } else {
    pixels[i].element = div;
  }

  updatePixel(pixels[i]);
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

  updatePixel(selectedPixel);

  localStorage.setItem("pixels", JSON.stringify(pixels));
}

function updatePixel(pixel) {
  if (pixel.logo) {
    pixel.element.style.background = `url(${pixel.logo}) no-repeat center`;
    pixel.element.style.backgroundSize = `contain`;
  } else {
    pixel.element.style.background = "#ddd";
  }

  if (!pixel.logo && !pixel.link) {
    pixel.element.classList.add("free");
  } else {
    pixel.element.classList.remove("free");
  }

  pixel.element.classList.add("flash");
  setTimeout(() => pixel.element.classList.remove("flash"), 500);

  updateFreePixelCounter();
}

pixelForm.addEventListener("submit", function(e) {
  e.preventDefault();
  const logo = logoInput.value.trim();
  const link = linkInput.value.trim();

  if (!logo || !link) {
    alert("Devi inserire sia logo che link!");
    return;
  }

  const freePixel = pixels.find(p => !p.logo && !p.link);
  if (!freePixel) {
    alert("Tutti i pixel sono già occupati!");
    return;
  }

  freePixel.logo = logo;
  freePixel.link = link;
  updatePixel(freePixel);

  alert("Hai acquistato il pixel numero: " + pixels.indexOf(freePixel));

  localStorage.setItem("pixels", JSON.stringify(pixels));

  logoInput.value = "";
  linkInput.value = "";
});

function updateFreePixelCounter() {
  const freeCount = pixels.filter(p => !p.logo && !p.link).length;
  const counter = document.getElementById('free-pixels');
  if(counter) counter.textContent = freeCount;
}