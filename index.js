let min = document.getElementById("m");
let sec = document.getElementById("s");
let mill = document.getElementById("mi");

let minutes = 0;
let seconds = 0;
let millis = 0;
let timer;

//stop wacth
function stopwatch() {
  millis++;

  if (millis > 99) {
    millis = 0;
    seconds++;
  }

  if (seconds > 59) {
    seconds = 0;
    minutes++;
  }
  //conditions
  let m, s, h;

  if (minutes < 10) {
    m = "0" + minutes;
  } else {
    m = minutes;
  }
  if (seconds < 10) {
    s = "0" + seconds;
  } else {
    s = seconds;
  }
  if (millis < 10) {
    h = "0" + millis;
  } else {
    h = millis;
  }

  min.innerHTML = m;
  sec.innerHTML = s;
  mill.innerHTML = h;
}

//functions

function start() {
  timer = setInterval(stopwatch, 10);
}

function stop() {
  clearInterval(timer);
}

function reset() {
  stop();
  minutes = 0;
  seconds = 0;
  millis = 0;
  min.innerHTML = "00";
  sec.innerHTML = "00";
  mill.innerHTML = "00";
}
