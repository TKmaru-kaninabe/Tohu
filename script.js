const tofu = document.getElementById("tofu");
const plate = document.getElementById("plate");
const stage = document.getElementById("stage");
const restartBtn = document.getElementById("restartBtn");

const silkBtn = document.getElementById("silkBtn");
const cottonBtn = document.getElementById("cottonBtn");

let type = "silk";
let hitCount = 0;
let broken = false;
let pieces = [];

const MAX_HITS = 10;

silkBtn.onclick = () => type = "silk";
cottonBtn.onclick = () => type = "cotton";

/* ===== 傷＋丸い刃文 ===== */
function addHitMark(x, y) {
  // 傷（短い線）
  const scar = document.createElement("div");
  scar.className = "scar";
  scar.style.left = `${x}px`;
  scar.style.top = `${y}px`;
  scar.style.transform = `rotate(${Math.random() * 180}deg)`;
  tofu.appendChild(scar);

  // 丸い刃文
  const ripple = document.createElement("div");
  ripple.className = "ripple";
  ripple.style.left = `${x - 20}px`;
  ripple.style.top = `${y - 20}px`;
  tofu.appendChild(ripple);
}

/* ===== 崩壊 ===== */
function breakTofu() {
  const n = 4;
  const size = 260 / n;

  const tofuRect = tofu.getBoundingClientRect();
  const stageRect = stage.getBoundingClientRect();
  const plateRect = plate.getBoundingClientRect();

  tofu.style.visibility = "hidden";

  for (let y = 0; y < n; y++) {
    for (let x = 0; x < n; x++) {
      const p = document.createElement("div");
      p.className = "piece";

      const s = size * (0.8 + Math.random() * 0.4);
      p.style.width = `${s}px`;
      p.style.height = `${s}px`;

      const px = tofuRect.left - stageRect.left + x * size;
      const py = tofuRect.top - stageRect.top + y * size;

      p.style.left = `${px}px`;
      p.style.top = `${py}px`;

      // 丸くて歪な blob 形
      const r1 = 40 + Math.random() * 30;
      const r2 = 40 + Math.random() * 30;
      const r3 = 40 + Math.random() * 30;
      const r4 = 40 + Math.random() * 30;
      p.style.borderRadius = `${r1}% ${r2}% ${r3}% ${r4}%`;

      stage.appendChild(p);
      pieces.push(p);

      const targetY =
        plateRect.top - stageRect.top - s * 0.3;

      const dx = (Math.random() - 0.5) * 90;
      const rot = (Math.random() - 0.5) * 40;

      requestAnimationFrame(() => {
        p.style.transition = "transform 1s cubic-bezier(.2,.7,.2,1)";
        p.style.transform =
          `translate(${dx}px, ${targetY - py}px) rotate(${rot}deg) scale(1.3,0.35)`;
      });
    }
  }

  restartBtn.style.display = "inline-block";
}

/* ===== クリック ===== */
tofu.addEventListener("click", e => {
  if (broken) return;

  const rect = tofu.getBoundingClientRect();
  const x = e.clientX - rect.left;
  const y = e.clientY - rect.top;

  hitCount++;
  addHitMark(x, y);

  tofu.style.animation = "none";
  tofu.offsetHeight;

  if (type === "cotton") {
    tofu.style.animation = "cottonShake 0.4s ease-out";
  } else {
    tofu.style.animation = "silkShake 0.2s ease-out";
  }

  if (hitCount >= MAX_HITS) {
    broken = true;
    setTimeout(breakTofu, 250);
  }
});

/* ===== リスタート ===== */
restartBtn.onclick = () => {
  hitCount = 0;
  broken = false;

  pieces.forEach(p => p.remove());
  pieces = [];

  tofu.innerHTML = "";
  tofu.style.visibility = "visible";
  tofu.style.animation = "none";

  restartBtn.style.display = "none";
};
