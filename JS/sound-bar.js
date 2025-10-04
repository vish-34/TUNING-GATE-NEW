// Get the elements from the DOM
const audio = document.getElementById('audio');
const masterPlay = document.getElementById('masterPlay');
const progressBar = document.querySelector('.progress-bar');
const progress = document.querySelector('.progress');
const currentTimeElement = document.getElementById('current-time');
const totalDurationElement = document.getElementById('total-duration');

// Funtion to play pause the audio
masterPlay.addEventListener('click', () => {
    if (audio.paused || audio.currentTime <=0) {
        audio.play();
        masterPlay.classList.remove('fa-play');
        masterPlay.classList.add('fa-pause') 
    }
    else {
        audio.pause();
        masterPlay.classList.remove('fa-pause');
        masterPlay.classList.add('fa-play');
    }
});


//Update the progress bar as the audioplays
audio.addEventListener('timeupdate', () => {
    // calculate the percentage of complexion
    const progressPercent = (audio.currentTime / audio.duration) *100;
    // Update the width of the progress bar
    progress.style.width = `${progressPercent}%`;
    // Update the current time as the song progress
    const currentTime = formatTime(audio.currentTime);
    currentTimeElement.textContent = currentTime;
});

// Allow user to seek by clicking the progress bar

progressBar.addEventListener('click' ,(e) => {
    const progressBarWidth = progressBar.clientWidth;
    const clickX = e.offsetX;
    const duration = audio.duration;

     // Calculate where in the song to seek based on click position
     audio.currentTime = (clickX / progressBarWidth) * duration;
});

// write code for the span tag to show duration

// initializing span tag with default values
currentTimeElement.textContent = "0:00";
totalDurationElement.textContent = "0:00";

audio.addEventListener('loadedmetadata', () => {
    // update the total duration when the song metadata is loaded
    const duration = formatTime(audio.duration);
    totalDurationElement.textContent = duration;
});

// Helper function to format time as M:SS
function formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secondsPart = Math.floor(seconds % 60);
    return `${minutes}:${secondsPart < 10 ? '0' : ''}${secondsPart}`;
}