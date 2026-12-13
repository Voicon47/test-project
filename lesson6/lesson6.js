let listStudents = [
  { name: "Quynh", old: 12 },
  { name: "Tri", old: 15 },
];

localStorage.setItem("listStudents", JSON.stringify(listStudents));

let username = localStorage.getItem("listStudents");

console.log("List Students: ", username);
console.log("List Students: ", JSON.parse(username));
console.log("Hehe");
