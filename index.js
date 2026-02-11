function revealImage() {
  document.getElementById("hiddenImage").style.display = "block";
}

function goPage2() {
  window.location.href = "nirvana.html";
}

function flipCard(card) {
  card.classList.toggle("flipped");
}

const audio = document.getElementById('nirvanaAudio');
const button = document.getElementById('audioButton');

// Function to toggle play/pause
function toggleAudio() {
  if(audio.paused) {
    audio.play().then(() => {
      button.textContent = "Pause";
    }).catch(error => {
      console.log("Audio cannot play:", error);
    });
  } else {
    audio.pause();
    button.textContent = "Play";
  }
}

// Attach function to button click
button.addEventListener('click', toggleAudio);
