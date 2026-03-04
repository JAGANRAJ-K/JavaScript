// let a="nickname";
// let obj={
//     name:"Ms Dhoni",
//     age:43,
//     "role":"wk",
//     1:"finisher",
//     a:"any",
//     any:a,
//     [a]:"captian cool" //already declared variable we can use by using []
// };

// console.log(obj[a]);
// console.log(obj["nickname"]);





// console.log(obj);
// console.log(obj.name);
// console.log(obj["name"]);
// console.log(obj.age);
// console.log(obj["age"]);
// console.log(obj.role);
// console.log(obj["role"]);
// console.log(obj[1]);

let nick="nickname";
let a="age"
let b=Symbol();
let c=Symbol();
let d="age"
let obj={
    name:"ms dhoni",
    age:43,
    [nick]:"thala"
    ,[a]:"random",
    [b]:"first value",
    [c]:"Second value",
    [d]:433
};
console.log(obj);
