class Animal {
  constructor(name, age) {
    this.name = name;
    this.age = age;
  }

  eat() {
    console.log(`${this.name} is eating.`);
  }

  info() {
    console.log(`${this.name} is ${this.age} years old.`);
  }
}

class Dog extends Animal {
  constructor(name, age, breed) {
    super(name, age); // get data from parent
    this.breed = breed;
  }

  bark() {
    console.log(`${this.name} is barking!`);
  }

  showBreed() {
    console.log(`${this.name} is a ${this.breed}.`);
  }
}