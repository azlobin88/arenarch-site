const gameplayVideo = document.querySelector('.hero-gameplay video');
const gameplayPlay = document.querySelector('.gameplay-play');

if (gameplayVideo && gameplayPlay) {
  gameplayVideo.controls = false;
  gameplayPlay.hidden = false;

  gameplayPlay.addEventListener('click', () => {
    gameplayPlay.hidden = true;
    gameplayVideo.controls = true;
    gameplayVideo.focus({ preventScroll: true });
    gameplayVideo.play().catch(() => {
      // The native controls remain available if playback cannot start.
    });
  }, { once: true });
}
