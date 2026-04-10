// map()
const num = [1,2,3,4,5]
let fact = 1;
const squares = num.map(num => num * num);
console.log(squares);

// calculate factorial of given array elements using map()
num.map(num => {
    for(let i=2;i<=num;i++){
        fact = fact * i;
    }        
});
console.log('Factorial= ',fact); // Output: 120
//============================================================

// filter()

// Using filter to get marks greater than or equal to 60
const marks = [45, 67, 89, 34, 90, 56];
const passedMarks = marks.filter(mark => mark >= 60);
console.log("Passed Marks:", passedMarks); // [67, 89, 90]
 
// Using reduce to calculate the sum of numbers
const sum = num.reduce((accumulator, current) => accumulator + current, 0);
console.log("Sum of Numbers:", sum); // 15
 
// challenge: from below array, create a new array which contains square of even numbers only
// const numbers = [1, 2, 3, 4, 5];
// expected output: [4, 16]
const squareOfEven = num.map(num => num * num).filter(n => n%2 == 0);
console.log('Square of even numbers: ',squareOfEven);