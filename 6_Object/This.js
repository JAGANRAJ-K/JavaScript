// console.log(this); //Window object or global object

// function abc() {
//     console.log(this); //window object
    
// }
// abc();

// let myobj={
//     name:"vignesh",
//     mobile:123456890,
//     xyz:function(){
//         console.log(this); //myobj
//     }
// }
// myobj.xyz();


// let obj1={
//     name:"MS.Dhoni",
//     greet:function () {
//         console.log("good evening",this.name);
        
//     }
// }

// let obj2={
//     name:"Virat",
//     greet:function () {
//         console.log("good evening "+this.name);
        
//     }
// }
// let obj3={
//     name:"Rohit",
//     greet:function () {
//         console.log("good evening "+this.name);
        
//     }
// }

// obj1.greet();
// obj2.greet();
// obj3.greet();

let obj1={
    name:"Vijay",
    age:55,
    ad:"cocola",
    greet:function () {
        console.log("good evening "+this.name);
    }
}
let obj2={
    name:"ajith",
    age:58,
    ad:"campa"
}
let obj3={
    name:"Surya",
    age:54,
    ad:"bru"
}

// function abc() {
//     console.log(this.ad);
// }

// abc.call(obj1);
// abc.call(obj2);
// abc.call(obj3);




// function greet(){
//     console.log("good morning "+this.name);
// }

// greet.call(obj1);
// greet.call(obj2);
// greet.call(obj3);


obj1.greet();
obj1.greet.call(obj2);
obj1.greet.call(obj3);