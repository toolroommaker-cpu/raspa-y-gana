const prizes = [
  "10% OFF","5% OFF","GRACIAS",
  "20% OFF","SIN PREMIO","ENVÍO GRATIS",
  "5% OFF","GRACIAS","15% OFF",
  "SIN PREMIO","10% OFF","GRACIAS",
  "30% OFF","SIN PREMIO","20% OFF"
];

const grid = document.getElementById("grid");

// 🔒 Verificar si ya jugó
if (localStorage.getItem("jugado")) {
  document.body.innerHTML = "<h2>⚠️ Ya utilizaste tu intento</h2>";
} else {

  prizes.forEach((text) => {
    const card = document.createElement("div");
    card.className = "card";

    const prize = document.createElement("div");
    prize.className = "prize";
    prize.innerText = text;

    const canvas = document.createElement("canvas");

    card.appendChild(prize);
    card.appendChild(canvas);
    grid.appendChild(card);

    const ctx = canvas.getContext("2d");

    canvas.width = 100;
    canvas.height = 100;

    canvas.style.width = "100%";
    canvas.style.height = "100%";

    ctx.fillStyle = "#888";
    ctx.fillRect(0, 0, canvas.width, canvas.height);

    let isDrawing = false;
    let revealed = false;

    // Mouse
    canvas.addEventListener("mousedown", () => isDrawing = true);
    canvas.addEventListener("mouseup", () => isDrawing = false);
    canvas.addEventListener("mousemove", scratch);

    // Touch
    canvas.addEventListener("touchstart", () => isDrawing = true);
    canvas.addEventListener("touchend", () => isDrawing = false);
    canvas.addEventListener("touchmove", scratchTouch, { passive: false });

    function scratch(e) {
      if (!isDrawing || revealed) return;

      const rect = canvas.getBoundingClientRect();
      const x = (e.clientX - rect.left) * (canvas.width / rect.width);
      const y = (e.clientY - rect.top) * (canvas.height / rect.height);

      draw(x, y);
    }

    function scratchTouch(e) {
      e.preventDefault();
      if (!isDrawing || revealed) return;

      const rect = canvas.getBoundingClientRect();
      const touch = e.touches[0];

      const x = (touch.clientX - rect.left) * (canvas.width / rect.width);
      const y = (touch.clientY - rect.top) * (canvas.height / rect.height);

      draw(x, y);
    }

    function draw(x, y) {
      ctx.globalCompositeOperation = "destination-out";
      ctx.beginPath();
      ctx.arc(x, y, 10, 0, Math.PI * 2);
      ctx.fill();

      check();
    }

    function check() {
      const pixels = ctx.getImageData(0, 0, canvas.width, canvas.height);
      let transparent = 0;

      for (let i = 3; i < pixels.data.length; i += 4) {
        if (pixels.data[i] === 0) transparent++;
      }

      const percent = (transparent / (canvas.width * canvas.height)) * 100;

      if (percent > 40 && !revealed) {
        prize.style.opacity = 1;
        revealed = true;

        // 🔒 Guardar intento usado
        localStorage.setItem("jugado", "true");

        // 🚫 Bloquear todo después de raspar uno
        document.querySelectorAll("canvas").forEach(c => {
          c.style.pointerEvents = "none";
        });
      }
    }
  });

}