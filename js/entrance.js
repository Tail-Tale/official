const entranceImages = [
  "images/illust89.jpg",
  "images/illust_perseid.webp",
  "images/illust_jaknic.webp"
];

function initEntranceSlides() {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const art = document.querySelector(".entrance-art");
  const slides = [art.querySelector("img")];

  const positions = [null, null, "35% 22%", "25% 22%"];
  entranceImages.forEach((src, i) => {
    const img = document.createElement("img");
    img.src = src;
    img.alt = "";
    if (positions[i + 1]) img.style.objectPosition = positions[i + 1];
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
  const bar = document.getElementById("loading-bar");
  const screen = document.getElementById("loading");
  if (!bar || !screen) return;

  const imgs = Array.from(document.images);
  let done = 0;
  const step = () => {
    done++;
    bar.style.width = (done / imgs.length * 100) + "%";
  };
  imgs.forEach(img => {
    if (img.complete) step();
    else {
      img.addEventListener("load", step, { once: true });
      img.addEventListener("error", step, { once: true });
    }
  });

  const loaded = new Promise(resolve => {
    if (document.readyState === "complete") resolve();
    else window.addEventListener("load", resolve, { once: true });
  });
  const minWait = new Promise(resolve => setTimeout(resolve, 900));
  const giveUp = new Promise(resolve => setTimeout(resolve, 6000));

  Promise.race([Promise.all([loaded, minWait]), giveUp]).then(() => {
    bar.style.width = "100%";
    setTimeout(() => screen.classList.add("hidden"), 400);
  });
}

initLoading();
