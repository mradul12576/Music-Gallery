const tracks = [
  { title: "Song 1", artist: "Artist A", src: "song1.mp3" },
  { title: "Song 2", artist: "Artist B", src: "song2.mp3" }
];

let currentTrack = 0;
const audio = document.getElementById("audio-player");
const progressBar = document.getElementById("progress-bar");
const volumeControl = document.getElementById("volume-control");

function loadTrack(index) {
  currentTrack = index;
  audio.src = tracks[index].src;
  document.getElementById("track-title").textContent = tracks[index].title;
  document.getElementById("track-artist").textContent = tracks[index].artist;
  audio.play();
}

function togglePlay() {
  if (audio.paused) {
    audio.play();
  } else {
    audio.pause();
  }
}

function nextTrack() {
  currentTrack = (currentTrack + 1) % tracks.length;
  loadTrack(currentTrack);
}

function prevTrack() {
  currentTrack = (currentTrack - 1 + tracks.length) % tracks.length;
  loadTrack(currentTrack);
}

function selectTrack(index) {
  loadTrack(index);
}

// Update progress bar
audio.addEventListener("timeupdate", () => {
  if (audio.duration) {
    progressBar.value = (audio.currentTime / audio.duration) * 100;
  }
});

// Seek in audio
progressBar.addEventListener("input", () => {
  audio.currentTime = (progressBar.value / 100) * audio.duration;
});

// Volume control
volumeControl.addEventListener("input", () => {
  audio.volume = volumeControl.value;
});

// Autoplay next track
audio.addEventListener("ended", nextTrack);

// Load first track on page load
window.onload = () => {
  loadTrack(currentTrack);
};
