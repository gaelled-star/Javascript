// const numbers = [5, 10, 15];

// function add(a, b, c) {
//   return a + b + c;
// }

// console.log(add(...numbers));

function add(num1, num2, ...numbers){
    console.log(num1);
    console.log(num2);
    console.log(numbers);
}

add(1, 2, 3, 4, 8, 30, 60, 20);
