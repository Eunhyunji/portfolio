//인트로
const overlay = document.getElementById("intro");
const video = document.getElementById("introVideo");
const progressEl = document.getElementById("progressBar");
const siteContent = document.getElementById("siteContent");
let rafId = null;

function updateProgress() {
  if (video.duration && !isNaN(video.duration)) {
    const pct = Math.min(100, (video.currentTime / video.duration) * 100);
    progressEl.style.width = pct + "%";
  }
  rafId = requestAnimationFrame(updateProgress);
}

function hideIntro() {
  if (rafId) cancelAnimationFrame(rafId);
  overlay.classList.add("hidden");
  try {
    video.pause();
  } catch (e) {}
  siteContent.style.visibility = "visible";
}

video.addEventListener("loadedmetadata", () => {
  if (!rafId) rafId = requestAnimationFrame(updateProgress);
});

video.addEventListener("ended", hideIntro);

// 자동재생 보장 시도
video.play().catch(() => {
  /* 모바일 브라우저에서 차단될 경우 수동 조작 필요 */
});
