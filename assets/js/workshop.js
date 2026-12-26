// Leave the native player available without JavaScript or if playback is blocked.
const workshopFilm = document.querySelector(".workshop-player video");
const workshopPlay = document.querySelector(".workshop-play");

if (workshopFilm && workshopPlay && workshopFilm.paused && !workshopFilm.currentTime) {
  const showControls = () => {
    workshopPlay.hidden = true;
    workshopFilm.controls = true;
  };

  workshopPlay.addEventListener("click", () => {
    showControls();
    workshopFilm.focus({ preventScroll: true });
    workshopFilm.play().catch(showControls);
  });
  workshopFilm.addEventListener("play", showControls, { once: true });
  workshopFilm.controls = false;
  workshopPlay.hidden = false;
}
