// // let listName = ["tien", "Tri", "Hieu", "Quynh", "Thy", "Nhu", "Tri"];

// // let timkiem = listName.indexOf("Tri");
// // console.log(timkiem);

// let person = {
//   username: "Marry",
//   age: 10,
//   address: "............",
// };

// if ("username" in person) {
//   console.log(person.username);
// } else {
//   console.log("NoName");
// }

// ///C2
// "username" in person ? console.log(person.username) : console.log("NoName");

// // if ("age" in person) {
// //   console.log(" Yes haivng");
// // }

// // if (person.hasOwnProperty("age")) {
// //   console.log("Yes age");
// // }

// // for (let key in person) {
// //   console.log(key);
// // }

// let studentLists = ["A", "B", "C"];

// for (let i = 0; i < studentLists.length; i++) {
//   console.log(studentLists[i]);
// }
// /// Push
// studentLists.push("Perry");
// console.log(studentLists);

// ///Slice

// studentLists.splice(0, 1, "New");
// console.log(studentLists);

// studentLists.splice(1, 3);
// console.log(studentLists);

// let vu = ["Vu", 12, "253 quang trung"];

let studentLists = [
  { usernam: "A", age: 10, address: "Q89" },
  { usernam: "B", age: 14, address: "Q88" },
  { usernam: "C", age: 12, address: "Q87" },
  { usernam: "AD", age: 123, address: "Q48" },
];
//1 them
let newPerson = { usernam: "ANew", age: 10, address: "Q89" };
studentLists.push(newPerson);

//2 In ra
for (let i = 0; i < studentLists.length; i++) {
  console.log(studentLists[i]);
}

//3 cap nhat hs 2
studentLists[1].usernam = "Nam";
console.log(studentLists);

//4

////DOM

let btn = document.getElementById("bt4");
btn.addEventListener("click", () => {
  let access = document.getElementById("ls4");
  let code = access.innerHTML;
  code += " midnight";
  access.innerHTML = code;
});
