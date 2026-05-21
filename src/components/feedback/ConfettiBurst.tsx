import confetti from "canvas-confetti";

export function fireSmallConfetti() {
  confetti({
    particleCount: 60,
    spread: 70,
    startVelocity: 35,
    origin: { y: 0.7 },
    scalar: 0.8,
    colors: ["#7c5cff", "#ff7ab8", "#ffb37a", "#62e2c0", "#5cd0ff"],
  });
}

export function fireBigConfetti() {
  const end = Date.now() + 1400;
  const colors = ["#7c5cff", "#ff7ab8", "#ffb37a", "#62e2c0", "#5cd0ff"];
  (function frame() {
    confetti({
      particleCount: 4,
      angle: 60,
      spread: 70,
      origin: { x: 0, y: 0.85 },
      colors,
    });
    confetti({
      particleCount: 4,
      angle: 120,
      spread: 70,
      origin: { x: 1, y: 0.85 },
      colors,
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
  // central burst
  confetti({
    particleCount: 140,
    spread: 120,
    startVelocity: 45,
    origin: { y: 0.5 },
    colors,
  });
}
