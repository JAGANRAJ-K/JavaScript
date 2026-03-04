// function functionname() {
    

//     console.log("Jana nayagan movie will not release tommorrow!!!");
    
// }
// functionname();

// // with parameters
// function addition(a , b) {
//     console.log(a+b);
// }
// addition();   //  o/p:NaN
// addition(10,20);


// function product(a,b,c) {
//     // console.log(a);
//     // console.log(b);
//     // console.log(c);
    
//     console.log(a*b*c);
    
// }
// // product();       o/p:-NaN Not a number (why because we can't perform multiplication or any other operation without initialization because of hoisting we will get the output as NaN)
// product(1,2,3);


// function abcd() {
//     console.log("hey there");

//     return 10;
// }
// let result=abcd();  //store the return value and the function called here

// // let res=abcd;  // here the entire function is stored in res variable and if try to call res it will call the function that actually stored in that variable
// // res();  
// console.log(result);


// function sub(a,b) {
//     return a-b;
// }

// let resultsub=Math.abs(sub(10,25));
// console.log(resultsub);


// //Named function

// function named() {

//     console.log("I'm named function");
// }
// named();

// //Anonyms Function

// // function () {
// //     console.log("Anonyms function");
    
// // }

// //Function with Expression

// // let iamNamedFunctionExpresion= function abc() {
// //     console.log("abc");
    
// // }
// // iamNamedFunctionExpresion();

// let a=function (){
//     console.log("function with expression");
// }
// a();

// //IIFE :-Immediately Invoked Function Expression

// (
//     function () {
//         console.log("This is IIFE function");    
//     }
// ) ();

// //Arrow Function

// let add=(a,b)=>{
//     console.log("this is arrow function");
//     console.log(a+b);   
// }
// add(15,47);

// let subtract=(a,b)=>{
//     console.log("this is subtraction");
//     console.log(a-b);
//     return "fuuuccccckkkk😒";
// }
// console.log(subtract(7,1));

// let mul=(a,b)=>{
//     console.log("Multiplication");
//     return a*b;
// }
// console.log(mul(75,34));


// let div=(a,b)=>a/b;

// console.log(div(10,2));

// let square=a=>a*a;

// console.log(square(7));
 

// //Nested function
// // let a=1000;
// function parent() {
//     console.log("this is parent function");
    
//     let a=100;
//     let b=200;

//     console.log(a,b);
//     // console.log(c,d);   Lexical scoping:- it means we can't access the child function variable in parent scope
    


//     function child()
//     {
//         let a=10;
//         let c=300;
//         let d=400;
//         console.log("this is child function");
//         console.log(a,b);
//         console.log(c,d);
        
        
//     }
//     child();
    
    
// }
// parent();

// function kannamma() {
    
//     let a="relationship";
//     let b="memories";
//     let hurt=0;
//     function munniyandi() {
//         console.log(b);
//         hurt++;
//         console.log(hurt);
        
        

//     }
// munniyandi();
//  return munniyandi;

// }
// kannamma();

// let resultfunction=kannamma();
// resultfunction();
// resultfunction();

// // higher order function
// let first=50;
// let second=100;

// function root(x,y,z) {
//     return z(x,y);
    
// }

// function add(a,b) {
//     return a+b;
    
// }
// function sub(a,b) {
//     return a-b;
// }
// function mul(a,b) {
//     return a*b;
// }
// function div(a,b) {
//     return a/b;
// }
// function mod(a,b) {
//     return a%b;
// }

// console.log(root(first,second,add));
// console.log(root(5000,1000,sub));
// console.log(root(5,80,mul));
// console.log(root(10,2,div));
// console.log(root(10,3,mod));

// //passing another function as a argument is higher order function
// // add(first,second);

function* abc() {
    console.log("hiii");
    yield 500;
    console.log("hello");
    yield 600;
    console.log("bye");
}
let gen=abc();

console.log(gen.next());
console.log(gen.next());
console.log(gen.next());
