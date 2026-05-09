

let age = 2;

switch (true) {
  case age >= 3 && age <= 4:
    console.log("Go to Nursery");
    break;

  case age >= 5 && age <= 10:
    console.log("Go to Primary School");
    break;

  case age >= 11 && age <= 16:
    console.log("Go to Secondary School");
    break;

  case age >= 17 && age <= 18:
    console.log("Go to Sixth Form or College");
    break;

  case age > 18:
    console.log("Go to University or Further Education");
    break;

  default:
    console.log("Invalid age");
}
