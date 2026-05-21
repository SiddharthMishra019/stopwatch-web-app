const display = document.getElementById("display");

const startBtn = document.getElementById("startBtn");
const pauseBtn = document.getElementById("pauseBtn");
const resetBtn = document.getElementById("resetBtn");
const lapBtn = document.getElementById("lapBtn");

const laps = document.getElementById("laps");

let timer = null;

let seconds = 0;
let minutes = 0;
let hours = 0;

/* START TIMER */

function startTimer(){

  if(timer !== null){
    return;
  }

  timer = setInterval(updateTime,1000);
}

/* UPDATE TIME */

function updateTime(){

  seconds++;

  if(seconds === 60){

    seconds = 0;
    minutes++;

    if(minutes === 60){

      minutes = 0;
      hours++;
    }
  }

  display.innerHTML =
  `${formatTime(hours)} : ${formatTime(minutes)} : ${formatTime(seconds)}`;
}

/* FORMAT TIME */

function formatTime(time){

  return time < 10
  ? `0${time}`
  : time;
}

/* PAUSE TIMER */

function pauseTimer(){

  clearInterval(timer);

  timer = null;
}

/* RESET TIMER */

function resetTimer(){

  clearInterval(timer);

  timer = null;

  seconds = 0;
  minutes = 0;
  hours = 0;

  display.innerHTML = "00 : 00 : 00";

  laps.innerHTML = "";
}

/* ADD LAP */

function addLap(){

  if(
    hours === 0 &&
    minutes === 0 &&
    seconds === 0
  ){
    return;
  }

  const lap = document.createElement("div");

  lap.textContent =
  `Lap - ${formatTime(hours)} : ${formatTime(minutes)} : ${formatTime(seconds)}`;

  laps.prepend(lap);
}

/* BUTTON EVENTS */

startBtn.addEventListener("click",startTimer);

pauseBtn.addEventListener("click",pauseTimer);

resetBtn.addEventListener("click",resetTimer);

lapBtn.addEventListener("click",addLap);