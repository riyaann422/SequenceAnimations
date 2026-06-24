function animateBox(color, x) {
  return new Promise(resolve => {
    const box = document.getElementById("box");

    box.style.background = color;
    box.style.transform = `translateX(${x}px)`;

    setTimeout(() => {
      resolve();
    }, 900);
  });
}

async function startAnimation() {
  await animateBox("#ff4d4d", 0);
  await animateBox("#00c6ff", 80);
  await animateBox("#00ff88", 160);
  await animateBox("#ffcc00", 240);
  await animateBox("#b300ff", 300);
}