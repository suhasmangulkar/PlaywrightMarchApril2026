const fruits = ["Apple", "Banana", "Cherry"];

for (let index in fruits) {
    console.log(index, fruits[index]);
}

const person = {name: "Sachin", age: 30, city: "Mumbai"};

for (let key in person) {
    console.log(key, person[key]);
}