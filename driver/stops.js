function makeStudents(names) {
  return names.map(function (n) {
    return { name: n, boarded: false };
  });
}

const stops = [
  {
    name: "Pine Ave & 2nd St", time: "07:35 AM", open: false,
    students: makeStudents(["Amina", "Brian", "Chloe", "Daniel", "Esther", "Felix"])
  },
  {
    name: "Maple Ridge Park", time: "07:42 AM", open: false,
    students: makeStudents(["Grace", "Henry", "Isabel", "Jonas", "Kelly", "Liam", "Mia", "Noah", "Olivia"])
  },
  {
    name: "Oak St & 5th Ave", time: "07:49 AM", open: false,
    students: makeStudents(["Paul", "Quinn", "Rita", "Samuel", "Tina", "Victor", "Wendy", "Zara"])
  },
  {
    name: "Oakridge High School", time: "08:00 AM", open: false, final: true,
    students: []
  }
];

const summaryText = document.getElementById("summaryText");
const barFill = document.getElementById("barFill");
const stopList = document.getElementById("stopList");

function updateSummary() {
  let total = 0;
  let boarded = 0;

  stops.forEach(function (s) {
    s.students.forEach(function (st) {
      total = total + 1;
      if (st.boarded) {
        boarded = boarded + 1;
      }
    });
  });

  summaryText.textContent = boarded + " / " + total;
  barFill.style.width = (total ? boarded / total * 100 : 0) + "%";
}

function renderStops() {
  stopList.innerHTML = stops.map(function (s, i) {
    const boardedCount = s.students.filter(function (st) { return st.boarded; }).length;
    const counter = s.final ? "Final stop" : boardedCount + "/" + s.students.length;

    const body = s.final
      ? `<p class="final-note">All students get off here.</p>`
      : `<button class="all-btn" data-all="${i}">Mark all boarded</button>` +
        s.students.map(function (st, j) {
          return `
            <label class="student">
              <input type="checkbox" data-stop="${i}" data-student="${j}" ${st.boarded ? "checked" : ""}>
              <span>${st.name}</span>
            </label>
          `;
        }).join("");

    return `
      <article class="stop ${s.open ? "open" : ""}">
        <button class="stop-head" data-toggle="${i}">
          <span class="num">${i + 1}</span>
          <span class="info">
            <strong>${s.name}</strong>
            <small>${s.time}</small>
          </span>
          <span class="counter">${counter}</span>
          <span class="arrow">▾</span>
        </button>
        <div class="stop-body">${body}</div>
      </article>
    `;
  }).join("");

  updateSummary();
}