const entranceImages = [
  "../images/illust89.jpg",
  "../images/illust_perseid.webp",
  "../images/illust_jaknic.webp"
];

function initEntranceSlides() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const art = document.querySelector(".entrance-art");
  const slides = [art.querySelector("img")];

  entranceImages.forEach((src) => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = "";
    art.appendChild(img);
    slides.push(img);
  });

  let current = 0;
  setInterval(() => {
    slides[current].classList.remove("active");
    current = (current + 1) % slides.length;
    slides[current].classList.add("active");
  }, 4500);
}

initEntranceSlides();

function initLoading() {
  const screen = document.getElementById("loading");
  const bar = document.getElementById("loading-bar");
  if (!screen || !bar) return;
  let prog = 0, finished = false;
  const done = () => {
    if (finished) return;
    finished = true;
    bar.style.width = "100%";
    setTimeout(() => screen.classList.add("hidden"), 450);
  };
  const t = setInterval(() => {
    prog += Math.random() * 16 + 4;
    if (prog >= 100) { clearInterval(t); done(); } else { bar.style.width = prog + "%"; }
  }, 70);
  setTimeout(done, 2500);
}

initLoading();
