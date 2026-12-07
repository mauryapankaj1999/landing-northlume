// Mobile menu
const burger = document.querySelector(".burger"),
  menu = document.getElementById("menu");
burger.addEventListener("click", () => {
  const o = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", o);
});
menu.querySelectorAll("a").forEach((a) =>
  a.addEventListener("click", () => {
    menu.classList.remove("open");
    burger.setAttribute("aria-expanded", false);
  }),
);

// FAQ accordion (ek time pe ek open)
document.querySelectorAll(".qa button").forEach((b) =>
  b.addEventListener("click", () => {
    const item = b.parentElement,
      was = item.classList.contains("open");
    document.querySelectorAll(".qa").forEach((q) => {
      q.classList.remove("open");
      q.firstElementChild.setAttribute("aria-expanded", false);
    });
    if (!was) {
      item.classList.add("open");
      b.setAttribute("aria-expanded", true);
    }
  }),
);

// Testimonial slider: dots + autoplay
const slider = document.getElementById("slider"),
  dots = document.getElementById("dots"),
  cards = [...slider.children];
cards.forEach((_, i) => {
  const d = document.createElement("button");
  d.setAttribute("aria-label", "Review " + (i + 1));
  d.onclick = () => go(i);
  dots.appendChild(d);
});
const go = (i) =>
  slider.scrollTo({
    left: cards[i].offsetLeft - slider.offsetLeft,
    behavior: "smooth",
  });
const sync = () => {
  const i = Math.round(slider.scrollLeft / (cards[0].offsetWidth + 18));
  [...dots.children].forEach((d, k) => d.classList.toggle("on", k === i));
};
slider.addEventListener("scroll", sync);
sync();
let cur = 0,
  timer = setInterval(() => {
    cur = (cur + 1) % cards.length;
    go(cur);
  }, 4500);
slider.addEventListener("pointerdown", () => clearInterval(timer));

// Video: click pe YouTube embed (apna video ID yahan daalo)
const VIDEO_ID = "dQw4w9WgXcQ";
document.querySelector(".play").addEventListener("click", (e) => {
  const box = e.target.closest(".video");
  box.innerHTML = `<iframe width="1059" height="595" src="https://www.youtube.com/embed/ti3J51Os_vU" title="छोटू पानी पूरी लगा | Rajpal Yadav, Akshay Kumar, Suniel Shetty | Phir Hera Pheri Movie | Movie Clip" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>`;
});
