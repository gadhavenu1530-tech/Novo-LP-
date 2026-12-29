const beat = document.querySelector("#beat");
const listenButton = document.querySelector("#listen-button");

listenButton.addEventListener("click", async () => {
  if (!beat.paused) {
    beat.pause();
    listenButton.innerHTML =
      '<span class="play-icon" aria-hidden="true">▶</span> Ouvir o beat';
    return;
  }

  try {
    await beat.play();
    listenButton.innerHTML =
      '<span class="play-icon" aria-hidden="true">■</span> Parar o beat';
  } catch {
    listenButton.textContent = "Formato não suportado";
  }
});

beat.addEventListener("ended", () => {
  listenButton.innerHTML =
    '<span class="play-icon" aria-hidden="true">▶</span> Ouvir o beat';
});
