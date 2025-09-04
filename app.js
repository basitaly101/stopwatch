
let startTime = 0;
let elapsedTime = 0;
let timerInterval;
let isRunning = false;

const minutesElement = document.getElementById('minutes');  
const secondsElement = document.getElementById('seconds');
const millisecondsElement = document.getElementById('milliseconds');
const startStopBtn = document.getElementById('startStopBtn');
const resetBtn = document.getElementById('resetBtn');
const pauseBtn = document.getElementById('pause');

function upDateTime() {
    elapsedTime = Date.now() - startTime;
    const milliseconds = Math.floor((elapsedTime % 1000) / 10);
    const seconds = Math.floor((elapsedTime / 1000) % 60);
    const minutes = Math.floor((elapsedTime / (1000 * 60)) % 60);
    minutesElement.textContent = String(minutes).padStart(2, '0');
    secondsElement.textContent = String(seconds).padStart(2, '0');
    millisecondsElement.textContent = String(milliseconds).padStart(2, '0');
}

startStopBtn.addEventListener('click', () => {
if(!isRunning ){
    startTime = Date.now() - elapsedTime;
    timerInterval = setInterval(upDateTime, 10);
    startStopBtn.textContent = 'Stop';
    isRunning = true;
}

});
pauseBtn.addEventListener('click', () => {
    if (isRunning) {
        clearInterval(timerInterval);
        startStopBtn.textContent = 'Start';
        isRunning = false;
    }
});
resetBtn.addEventListener('click', () => {
    clearInterval(timerInterval);
    elapsedTime = 0;
    minutesElement.textContent = '00';
    secondsElement.textContent = '00';
    millisecondsElement.textContent = '00';
    startStopBtn.textContent = 'Start';
    isRunning = false;
}
);