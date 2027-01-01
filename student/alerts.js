const alerts = [
  { type: "bus", icon: "🚌", title: "Bus is 5 minutes away", time: "7:41 AM", text: "Bus 14 is approaching Oak St & 5th Ave." },
  { type: "arrived", icon: "✔", title: "Bus has arrived", time: "Yesterday", text: "Bus 14 arrived at Oakridge High School." },
  { type: "delay", icon: "⚠", title: "Delay on route", time: "Tue", text: "Traffic on Pine Ave. Expect an 8 min delay." }
];

const alertList = document.getElementById("alertList");
const emptyMsg = document.getElementById("emptyMsg");
const showBtn = document.getElementById("showBtn");
const clearBtn = document.getElementById("clearBtn");
const refreshBtn = document.getElementById("refreshBtn");

function renderAlerts(items) {
  if (items.length === 0) {
    alertList.innerHTML = "";
    emptyMsg.style.display = "block";
    return;
  }

  emptyMsg.style.display = "none";

  alertList.innerHTML = items.map(function (a) {
    return `
      <article class="card">
        <div class="icon ${a.type}">${a.icon}</div>
        <div class="card-body">
          <div class="card-head">
            <h3>${a.title}</h3>
            <span class="time">${a.time}</span>
          </div>
          <p>${a.text}</p>
        </div>
      </article>
    `;
  }).join("");
}

clearBtn.addEventListener("click", function () {
  renderAlerts([]);
});

showBtn.addEventListener("click", function () {
  renderAlerts(alerts);
});

refreshBtn.addEventListener("click", function () {
  refreshBtn.classList.add("spinning");
  renderAlerts(alerts);
  setTimeout(function () {
    refreshBtn.classList.remove("spinning");
  }, 600);
});

renderAlerts(alerts);