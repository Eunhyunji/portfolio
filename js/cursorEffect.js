// 마우스 커서 효과
// ----------------- 전역 변수 -----------------
const cursor = document.getElementById("cursor"); // 커서 컨테이너
const amount = 20; // 총 점 갯수
const sineDots = Math.floor(amount * 0.3); // idle 시 진동하는 점 갯수
const width = 26; // 점 이동 범위
const idleTimeout = 150; // 마우스 정지 후 idle 판정 시간(ms)

let lastFrame = 0; // 이전 프레임 시간
let mousePosition = { x: 0, y: 0 }; // 마우스 위치
let dots = []; // 점 배열
let timeoutID; // idle 타이머 ID
let idle = false; // idle 상태 여부

// ----------------- 커서 점 클래스 -----------------
class Dot {
  constructor(index = 0) {
    this.index = index;
    this.anglespeed = 0.05; // idle 진동 속도
    this.x = 0;
    this.y = 0;
    this.scale = 1 - 0.05 * index; // 작은 점일수록 scale 작음
    this.range = width / 2 - (width / 2) * this.scale + 2; // idle 진동 범위
    this.element = document.createElement("span"); // 실제 점 엘리먼트
    gsap.set(this.element, { scale: this.scale });
    cursor.appendChild(this.element);
  }

  lock() {
    // idle 시 진동을 위해 위치 고정
    this.lockX = this.x;
    this.lockY = this.y;
    this.angleX = Math.PI * 2 * Math.random();
    this.angleY = Math.PI * 2 * Math.random();
  }

  draw(delta) {
    if (!idle || this.index <= sineDots) {
      gsap.set(this.element, { x: this.x, y: this.y });
    } else {
      // idle 시 진동 효과
      this.angleX += this.anglespeed;
      this.angleY += this.anglespeed;
      this.y = this.lockY + Math.sin(this.angleY) * this.range;
      this.x = this.lockX + Math.sin(this.angleX) * this.range;
      gsap.set(this.element, { x: this.x, y: this.y });
    }
  }
}

// ----------------- 초기화 -----------------
function init() {
  window.addEventListener("mousemove", onMouseMove);
  window.addEventListener("touchmove", onTouchMove);
  lastFrame += new Date();
  buildDots(); // 점 생성
  render(); // 렌더링 시작
  startIdleTimer(); // idle 타이머 시작
}

// ----------------- idle 타이머 -----------------
function startIdleTimer() {
  timeoutID = setTimeout(goInactive, idleTimeout);
  idle = false;
}

function resetIdleTimer() {
  clearTimeout(timeoutID);
  startIdleTimer();
}

function goInactive() {
  idle = true;
  for (let dot of dots) {
    dot.lock(); // 점 위치 고정
  }
}

// ----------------- 점 생성 -----------------
function buildDots() {
  for (let i = 0; i < amount; i++) {
    let dot = new Dot(i);
    dots.push(dot);
  }
}

// ----------------- 마우스 / 터치 이벤트 -----------------
const onMouseMove = (event) => {
  mousePosition.x = event.clientX - width / 2;
  mousePosition.y = event.clientY - width / 2;
  resetIdleTimer();
};

const onTouchMove = (event) => {
  mousePosition.x = event.touches[0].clientX - width / 2;
  mousePosition.y = event.touches[0].clientY - width / 2;
  resetIdleTimer();
};

// ----------------- 렌더링 -----------------
const render = (timestamp) => {
  const delta = timestamp - lastFrame;
  positionCursor(delta);
  lastFrame = timestamp;
  requestAnimationFrame(render);
};

// ----------------- 커서 위치 계산 -----------------
const positionCursor = (delta) => {
  let x = mousePosition.x;
  let y = mousePosition.y;
  dots.forEach((dot, index, dots) => {
    let nextDot = dots[index + 1] || dots[0];
    dot.x = x;
    dot.y = y;
    dot.draw(delta);
    // 점 간 이동 비율을 줄여 꼬리 길이 조절
    if (!idle || index <= sineDots) {
      const dx = (nextDot.x - dot.x) * 0.15;
      const dy = (nextDot.y - dot.y) * 0.15;
      x += dx;
      y += dy;
    }
  });
};

// ----------------- 실행 -----------------
init();
