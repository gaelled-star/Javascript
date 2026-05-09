// const arr1 = [1, 2];
// const arr2 = [3, 4];

// const merged = [...arr1, ...arr2];

// console.log(merged);

// const user = {
//   name: "Ali",
//   age: 20,
// };

// const newUser = {
//   ...user,
//   city: "London",
// };

// console.log(newUser);

// function show(first, ...rest) {
//   console.log("First:", first);
//   console.log("Rest:", rest);
// }

// show(10, 20, 30, 40);

function multiply(x,y) {
    return x *y;
}

let numbers = [3,5]
let result = multiply(...numbers);
console.log(result);