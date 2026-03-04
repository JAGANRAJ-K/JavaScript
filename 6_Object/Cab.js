let a=100;
let b=200;
console.log("javascript");
console.log(`Im
    a value ${a}and im b value ${b}`);
console.log('javascript');

let obj1={
    name:"vijay",
    mobile:123456789,
    // call:greet
    
};
let obj2={
    name:"ajith",
    mobile:123456789
};
let obj3={
    name:"suriya",
    mobile:123468679
};

function abc(age,email)
{
    console.log(`my name is${this.name} and mobile no is ${this.mobile} and his age is ${age} and his email is${email}`);
    
}
// abc.call(obj1,12,"abc@gmail.com");
// abc.call(obj2,12,"abc@gmail.com");
// abc.apply(obj1,[64,"1234@gmail.com"]); //if we use apply then we pass argument through array 
// abc.apply(obj2);


let bcd=abc.bind(obj3,21,"abcd@gmail.com");

bcd();