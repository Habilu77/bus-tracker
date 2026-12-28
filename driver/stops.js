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
