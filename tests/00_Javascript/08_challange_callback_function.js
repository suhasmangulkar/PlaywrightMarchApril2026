// challenge: Create a function calculate that takes two numbers
// and a callback function. The callback should define the
// operation (add, subtract, multiply, divide).

function add(a,b){
    return `Addition=${a+b}`;
}
function substract(a,b){
    return `Substraction=${a-b}`;
}
function multiply(a,b){
    return `Multiplication=${a*b}`;
}
function divide(a,b){
    return `Division=${a/b}`;
}

function calculate(callback){
    const a = 100; const b = 20;
    console.log(callback(a,b));
}

calculate(add);
calculate(substract);
calculate(multiply);
calculate(divide);