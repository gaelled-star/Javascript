const user = {
  name: "Alice",
  age: 25,
};

// // Object -> JSON string
const jsonString = JSON.stringify(user);

console.log(jsonString);

// JSON string -> Object
const parsed = JSON.parse(jsonString);

console.log(parsed.name);
