"use strict";

(() => {
  const logo = document.getElementById("logo");
  if (!logo) return;

  let x = 28;
  let y = 40;
  let vx = 165;
  let vy = 125;
  let maxX = 0;
  let maxY = 0;
  let previous = null;

  function draw() {
    logo.style.transform = `translate3d(${x}px, ${y}px, 0)`;
  }

  function resize() {
    const size = Math.min(128, window.innerWidth, window.innerHeight);
    logo.style.width = `${size}px`;
    logo.style.height = `${size}px`;
    maxX = Math.max(0, window.innerWidth - size);
    maxY = Math.max(0, window.innerHeight - size);
    x = Math.min(Math.max(0, x), maxX);
    y = Math.min(Math.max(0, y), maxY);
    draw();
  }

  function frame(now) {
    const delta = previous === null ? 0 : Math.min((now - previous) / 1000, 0.05);
    previous = now;
    x += vx * delta;
    y += vy * delta;

    if (maxX === 0) x = 0;
    else if (x <= 0 || x >= maxX) {
      x = Math.min(maxX, Math.max(0, x));
      vx = x === 0 ? Math.abs(vx) : -Math.abs(vx);
    }
    if (maxY === 0) y = 0;
    else if (y <= 0 || y >= maxY) {
      y = Math.min(maxY, Math.max(0, y));
      vy = y === 0 ? Math.abs(vy) : -Math.abs(vy);
    }

    draw();
    window.requestAnimationFrame(frame);
  }

  window.addEventListener("resize", resize);
  document.addEventListener("visibilitychange", () => {
    previous = null;
  });
  document.addEventListener("dblclick", () => {
    if (document.fullscreenElement) document.exitFullscreen?.().catch(() => {});
    else document.documentElement.requestFullscreen?.().catch(() => {});
  });

  resize();
  window.requestAnimationFrame(frame);
})();
