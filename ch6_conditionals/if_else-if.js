let age = 18;

if (age >= 0 && age <= 4) {
  console.log("Go to Nursery");
} else if (age >= 5 && age <= 10) {
  console.log("Go to Primary School");
} else if (age >= 11 && age <= 16) {
  console.log("Go to Secondary School");
} else if (age >= 17 && age <= 18) {
  console.log("Go to Sixth Form or College");
} else if (age > 18) {
  console.log("Go to University or Further Education");
} else {
  console.log("Too young for school");
}
