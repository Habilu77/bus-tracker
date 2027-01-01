const busMarker = document.getElementById("busMarker");
const etaValue = document.getElementById("etaValue");
const statusBadge = document.getElementById("statusBadge");

const route = [
  { top: 74, left: 22 },
  { top: 60, left: 22 },
  { top: 46, left: 22 },
  { top: 36, left: 22 },
  { top: 36, left: 40 },
  { top: 36, left: 56 },
  { top: 22, left: 56 }
];

let step = 0;
let minutesLeft = 4;

function moveBus() {
  if (step >= route.length) {
    statusBadge.textContent = "Arrived";
    etaValue.textContent = "0 min";
    clearInterval(timer);
    return;
  }

  busMarker.style.top = route[step].top + "%";
  busMarker.style.left = route[step].left + "%";

  minutesLeft = Math.max(0, 4 - Math.floor(step * 4 / route.length));
  etaValue.textContent = minutesLeft + " min";

  step = step + 1;
}

moveBus();
const timer = setInterval(moveBus, 2000);