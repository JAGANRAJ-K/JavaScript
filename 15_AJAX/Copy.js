// let a=10;

// let b=a;
// console.log(a);
// console.log(b);
// b=15;
// console.log(b);
// console.log(a);


// let obj={
//     title:"iphone16",
//     price:150000,
//     rating:4.8,
//     quantity:50,
//     availablity:true
// };

// let obj1=obj;  //reference copy (same address for both the object) so if we made any changes on copy object it will reflect


// console.log(obj);
// console.log(obj1);

// obj1.quantity=100;

// console.log(obj1);
// console.log(obj);

// let obj2={
//     name:"jagan",
//     email:"abc@gmail.com",
//     phone:123454321
// };

// let obj3={...obj2}  //spread operator  shallow copy

// obj2.name="jagan raj"
// console.log(obj3);

// let obj4=Object.assign({},obj);
// console.log(obj);
// obj4.title="samsung"
// console.log(obj4);

let obj={
    name:"msd",
    team:"india",
    role:"captain",
    retired:true,
    local:{
        teamName:"csk",
        hisRole:"wk",
        isHeRetired:false
    }
}
// let obj2={...obj};

// obj2.role="wicketkeeper"
// obj2.local.hisRole="captain"

// console.log(obj);
// console.log(obj2);

let obj3=JSON.parse(JSON.stringify(obj));

obj3.local.hisRole="captain"

console.log(obj);
console.log(obj3);


let obj4=structuredClone(obj);  //deep copy
console.log(obj4);


