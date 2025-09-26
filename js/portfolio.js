// 스크롤시 Header 배경 변화
window.addEventListener("scroll", () => {
  document
    .querySelector("header")
    .classList.toggle("scrolled", window.scrollY > 50);
});

// Work 필터
function filterWork(category) {
  document.querySelectorAll(".work-item").forEach((item) => {
    if (category === "all" || item.dataset.category === category) {
      item.style.display = "block";
    } else {
      item.style.display = "none";
    }
  });
  document
    .querySelectorAll(".filter button")
    .forEach((btn) => btn.classList.remove("active"));
  event.target.classList.add("active");
}

// 스크롤 애니메이션
const faders = document.querySelectorAll(".fade-up");
const appearOptions = { threshold: 0.3 };
const appearOnScroll = new IntersectionObserver((entries, observer) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, appearOptions);

faders.forEach((fader) => appearOnScroll.observe(fader));

// 인트로 스크립트
// const items = [
//   document.getElementById("i1"),
//   document.getElementById("i2"),
//   document.getElementById("i3"),
//   document.getElementById("i4"),
// ];
const scrollText = document.getElementById("scroll-text");
const intro = document.getElementById("intro");
const main = document.getElementById("siteContent");

let delay = 0;
// items.forEach((el) => {
//   setTimeout(() => (el.style.opacity = 1), delay);
//   setTimeout(() => (el.style.opacity = 0), delay + 1500);
//   delay += 2000;
// });

// setTimeout(() => (scrollText.style.opacity = 1), delay);

setTimeout(() => {
  intro.style.opacity = 0;
  intro.style.pointerEvents = "none";
  main.style.opacity = 1;
  document.body.style.overflow = "auto";
}, delay + 2500);
