function test(){
    age = 30;
    if(age > 18){
        var country = "India"; // var is function scoped, it can be accessed anywhere within the function
        let city = "Pune"; // let is block scoped, it can only be accessed within the block where it's defined
        const state = "Maharashtra"; // const is block scoped, it can only be accessed within the block where it's defined
    }
    console.log("var country:", country); // This will work
    //console.log("let city:", city);
    console.log("const:", state);
}

test();

