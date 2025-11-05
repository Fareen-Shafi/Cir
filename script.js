const spiral = document.getElementById("spiral");

let i = 0;
const maxLayers = 180; // how many squares
const delay = 50;      // speed of drawing (ms)

function drawSpiral() {
  if (i >= maxLayers) return;

  let span = document.createElement("span");

  // rotate & scale gradually
  span.style.transform = `rotate(${i * 5}deg) scale(${1 - i * 0.005})`;

  // rainbow color (smooth using HSL)
  span.style.borderColor = `hsl(${i * 10}, 100%, 50%)`;

  spiral.appendChild(span);

  i++;
  setTimeout(drawSpiral, delay);
}

// start drawing
drawSpiral();
