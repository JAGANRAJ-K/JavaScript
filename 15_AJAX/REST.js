// let myObj={
//     name:"jagan raj",
//     email:"abc@gmail.com",
//     mobile:123456789,
//     gender:"male",
//     job:"unemployed"
// };


// let {name,email}=myObj  //object destruction  use {} and variable name should be key but order is not important

// console.log(myObj.name);
// console.log(name);
// console.log(myObj.email);
// console.log(email);

// let ipl=["CSK","MI","SRH","KKR"];

// console.log(ipl[2]);
// let [first,second]=ipl;  //array destruction use[] and variable name can be any but order is important


// console.log(first);
// console.log(second);

let product={
    id:1,
    name:"laptop",
    brand:"hp",
    price:65000,
    ram:"16gb"
}

let {price,...obj2}=product;

console.log(price);
// console.log(name);

console.log(obj2);

let brand=["Apple","samsung","oneplus","huwawei","Iqoo"];

let[first,second,...brands]=brand;  //...its is rest operator after destructor remaining value we wanna collect then we use this it will collect those

console.log(brands);

function abc(m,n,...arg) {
    
    console.log(m);
    console.log(n);
    console.log(arg);
}
abc("hello","hi","vannakkam","bye");
