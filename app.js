const scene = document.getElementById('scene');
const canvas = document.getElementById('signatureCanvas');
const ctx = canvas.getContext('2d');
const boardHint = document.getElementById('boardHint');
const clearButton = document.getElementById('clearButton');
const nextButton = document.getElementById('nextButton');
const pauseButton = document.getElementById('pauseButton');
const soundButton = document.getElementById('soundButton');
const complete = document.getElementById('complete');
const againButton = document.getElementById('againButton');
const targetName = document.getElementById('targetName');
const completeName = document.getElementById('completeName');
const roundLabel = document.getElementById('roundLabel');
const dots = [...document.querySelectorAll('.dots i')];

const names = ['小白', '阿奇', '小美', '豆豆', '老大'];
let round = 0;
let drawing = false;
let hasSignature = false;

function resizeCanvas() {
  const rect = canvas.getBoundingClientRect();
  const ratio = window.devicePixelRatio || 1;
  canvas.width = Math.round(rect.width * ratio);
  canvas.height = Math.round(rect.height * ratio);
  ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
  ctx.lineCap = 'round';
  ctx.lineJoin = 'round';
  ctx.strokeStyle = '#252b38';
  ctx.lineWidth = Math.max(2.5, rect.width / 70);
  if (!hasSignature) ctx.clearRect(0, 0, rect.width, rect.height);
}

function point(event) {
  const rect = canvas.getBoundingClientRect();
  return { x: event.clientX - rect.left, y: event.clientY - rect.top };
}

canvas.addEventListener('pointerdown', event => {
  drawing = true;
  hasSignature = true;
  canvas.setPointerCapture(event.pointerId);
  boardHint.classList.add('hidden');
  nextButton.disabled = false;
  const p = point(event);
  ctx.beginPath();
  ctx.moveTo(p.x, p.y);
});

canvas.addEventListener('pointermove', event => {
  if (!drawing) return;
  const p = point(event);
  ctx.lineTo(p.x, p.y);
  ctx.stroke();
});

canvas.addEventListener('pointerup', () => { drawing = false; });
canvas.addEventListener('pointercancel', () => { drawing = false; });

clearButton.addEventListener('click', () => {
  const rect = canvas.getBoundingClientRect();
  ctx.clearRect(0, 0, rect.width, rect.height);
  hasSignature = false;
  boardHint.classList.remove('hidden');
  nextButton.disabled = true;
});

nextButton.addEventListener('click', () => {
  if (!hasSignature) return;
  dots[round].classList.remove('active');
  dots[round].classList.add('done');
  round += 1;

  if (round >= names.length) {
    completeName.textContent = `${names[names.length - 1]}很高興！`;
    complete.hidden = false;
    return;
  }

  targetName.textContent = names[round];
  roundLabel.textContent = `第 ${round + 1} 題`;
  dots[round].classList.add('active');
  clearButton.click();
});

againButton.addEventListener('click', () => {
  round = 0;
  complete.hidden = true;
  targetName.textContent = names[0];
  roundLabel.textContent = '第 1 題';
  dots.forEach((dot, index) => dot.className = index === 0 ? 'active' : '');
  clearButton.click();
});

pauseButton.addEventListener('click', () => {
  if (scene.paused) {
    scene.play();
    pauseButton.textContent = 'Ⅱ';
  } else {
    scene.pause();
    pauseButton.textContent = '▶';
  }
});

soundButton.addEventListener('click', () => {
  scene.muted = !scene.muted;
  soundButton.textContent = scene.muted ? '♪' : '♫';
});

window.addEventListener('resize', resizeCanvas);
targetName.textContent = names[0];
resizeCanvas();
