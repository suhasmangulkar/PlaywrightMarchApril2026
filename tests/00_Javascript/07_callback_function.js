function greet(name){
    return `Hello, ${name}`;
}

function processUserInput(callback) {
    const name = 'Sachin';
    console.log(callback(name));
}

processUserInput(greet);