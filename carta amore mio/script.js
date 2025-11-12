document.addEventListener("DOMContentLoaded", () => {
  const btn = document.getElementById("openBtn");
  const letter = document.getElementById("letter");
  const envelope = document.getElementById("envelope");
  const song = document.getElementById("song");
  const typedText = document.getElementById("typed");

  const mensaje = "Desde que te vi supe que había algo especial en ti 💖 Cada sonrisa tuya ilumina mi día y cada pensamiento tuyo me saca una sonrisa. Esta carta es solo un pequeño detalle para recordarte lo increíble que eres 💕";

  btn.addEventListener("click", () => {
    // Oculta el sobre
    envelope.style.opacity = "0";
    envelope.style.transform = "scale(0.5)";
    // Muestra la carta
    setTimeout(() => {
      envelope.style.display = "none";
      letter.classList.remove("hidden");
      letter.classList.add("show");
      // Reproduce canción
      song.play();
      // Escribe texto letra por letra
      let i = 0;
      function escribir() {
        if (i < mensaje.length) {
          typedText.textContent += mensaje.charAt(i);
          i++;
          setTimeout(escribir, 50);
        }
      }
      escribir();
    }, 600);
  });
});
