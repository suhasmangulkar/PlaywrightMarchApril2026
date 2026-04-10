//4. Power Calculator Calculate the power of a number (e.g., 2^5) using a while loop. 
//Hint: Multiply the base by itself in each iteration until the exponent is reached.

let base = 3;
let result = 1;
let exponent = 3;
let count = 0;

while(count < exponent){
    result = result * base;
    count++;
}
console.log(result);