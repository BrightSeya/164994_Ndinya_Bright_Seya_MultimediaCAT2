const video = document.getElementById('wildlifeVideo');
const videoContainer = document.querySelector('.video-container');
const toggleBtn = document.getElementById('toggleBtn');

toggleBtn.addEventListener('click', () => {
  const isHidden = videoContainer.style.display === 'none';

  if (isHidden) {
    // Show and play the video
    videoContainer.style.display = 'block';
    video.play();
    toggleBtn.textContent = 'Hide Video';
    toggleBtn.setAttribute('aria-pressed', 'false');
  } else if (video.paused) {
    // Video is visible but paused -> play it
    video.play();
    toggleBtn.textContent = 'Hide Video';
  } else {
    // Video is visible and playing -> hide it (and pause to save resources)
    video.pause();
    videoContainer.style.display = 'none';
    toggleBtn.textContent = 'Show Video';
    toggleBtn.setAttribute('aria-pressed', 'true');
  }
});
