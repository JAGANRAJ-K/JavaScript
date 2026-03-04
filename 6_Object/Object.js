// let obj={
//     dish:"Biriyani",
//     price:150,
//     place:"Biriyani Boys",
//     available:true
// }
// console.log(obj);
// console.log(typeof obj);
// console.log(obj.available);


// let mobile={
//     number:9029381093,
//     email:"abc@gmail.com",
//     model:"Redmi",
//     ram:"6gb"
// };
// console.log(mobile);
// console.log(mobile.number);
// console.log(mobile.email);

// let ipl=["csk","mi","kkr","srh","gt","kx1p","rr","lsg","dc","rcb",true,null,undefined];
// console.log(typeof ipl);
// console.log(ipl);
// console.log(ipl[0]);

// let food=["Biriyani","Fried rice","parrota"];
// console.log(food);
// console.log(food[0]);


// console.log(this);
// function abc() {  //this is function
//     console.log(this);
    
// }
// abc();

// let obj={
//     name:"jagan",
//     msg:function(){
//         console.log("I am in Object"); // this is method
//     }

// }
// console.log(obj.name);

// let obj1={
//     dish:"idli",
//     price:20,
//     rating:5
// };

// console.log(obj1.price);
// obj1.rating=4.5;
// obj1.price=10;

// console.log(obj1);

// obj1.place="arumbakkam";
// obj1.available=true;

// console.log(obj1);

// let obj1={};
// let obj2={};
// let obj3={};
// let obj4={};
// let obj5={};
// let obj6={};

// obj1.name="Dhoni"
// obj1.age=45;

// obj2.name="Virat";
// obj2.age=38;

// obj3.name="Rohit"
// obj3.age=42;

// console.log(obj1);

// function obj(name,age) {
//     this.name=name;
//     this.age=age;
// }

// obj.call(obj1,"Dhoni",34);
// obj.call(obj2,"Virat",54);
// obj.call(obj3,"Rohit",44);


// obj.apply(obj4,["Pandya",27]);
// obj.apply(obj5,["Jadeja",34]);
// obj.apply(obj6,["Suryakumar Yadav",27]);


// console.log(obj1);
// console.log(obj2);
// console.log(obj3);
// console.log(obj4);
// console.log(obj5);
// console.log(obj6);

// function Abc(x,y)
// {
//     this.name=x;
//     this.age=y;
// }

// let obj1=new Abc("Dhoni",34);
// let obj2=new Abc("Rohit",28);
// let obj3=new Abc("Virat",43);

// console.log(obj1);
// console.log(obj2);
// console.log(obj3);

function Product(name,price,rating,available){
    this.name=name;
    this.price=price;
    this.rating=rating;
    this.available=available;
}

let obj1=new Product("Apple",75000,4.0,false)
let obj2=new Product("Samsung",65000,4.5,true)
let obj3=new Product("Oneplus",54000,3.7,true)
let obj4=new Product("Nothing",79000,3.8,true)
let obj5=new Product("Mi",35000,3.0,true)

console.log(obj1);
console.log(obj2);
console.log(obj3);
console.log(obj4);
console.log(obj5);
