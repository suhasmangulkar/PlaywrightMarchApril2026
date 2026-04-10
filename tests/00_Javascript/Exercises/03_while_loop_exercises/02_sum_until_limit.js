//While Loop Exercises 
//Concept: A while loop repeats a block of code as long as a condition is true.

//2. Sum Until Limit Create a program that keeps adding numbers (1, 2, 3, …) until the 
//sum exceeds a user-defined limit. Print the final sum. Hint: Use a while loop to 
//check if the sum is below the limit.

const limit = 20;
let sum = 0;
while(sum < limit){
    sum = sum + 1;
}
console.log("Sum of numbers until limit:", sum);