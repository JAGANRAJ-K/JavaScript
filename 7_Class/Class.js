// Function constructor

// function Abc(name,price,rating){
//     this.name=name;
//     this.price=price;
//     this.rating=rating;
// }

// let Obj=new Abc("Iphone",125000,4.5);
// console.log(Obj);

//Class Constructor

// class Movies{
//     constructor(name,Movie,rating){
//         this.name=name;
//         this.Movie=Movie;
//         this.rating=rating;
//     }
// }

// let obj2=new Movies("Ajith","mankatha",4.3);
// let obj3=new Movies("Vijay","Theri",4.2);

// console.log(obj2);
// console.log(obj3);


// class Bike {
//     constructor(name,cc,model,mileage) {
//         this.name=name;
//         this.model=model;
//         this.cc=cc;
//         this.mileage=mileage;
//     }
// }

// let bike1=new Bike("Yamaha",100,"Rx100",35);
// let bike2= new Bike("Bajaj",200,"Pulsar RS",30);
// let bike3=new Bike("RoyalEnfield",650,"Continental GT",18);
// let bike4=new Bike("Yamaha",155,"R15",55);

// console.log(bike1);
// console.log(bike2);
// console.log(bike3);
// console.log(bike4);

// By Object creation
// let obj= new Object();

// console.log(obj);


// let obj1={
//     name:"Ajith",
//     nickname:"Thala",
//     greet:function(){
//         console.log(`Good Morning from ${this.name}`);
//     },

//     aim(){
//         console.log("Aim");
        
//     }
// };

// obj1.greet();
// obj1.aim();

// let obj2={
//     name:"Vijay",
//     nickname:"Thalapathy",
//     greet:function(){
//         console.log(`good morning from ${this.name}`);
        
//     },
//     aim(){
//         console.log("Uncle");
        
//     }

// }
// obj2.greet();
// obj2.aim();

// function Actor(name,nickname)
// {
//     this.name=name;
//     this.nickname=nickname;
//     this.greet=function(){
//         console.log(`Good morning ${this.name}`);
        
//     }
//     this.aim=function(){
//         console.log("Became cheif minister of tamilnadu");
        
//     }
// }
// let obj1=new Actor("Vijay","Thalapathy");

// obj1.greet();
// obj1.aim();

class Actor{
    constructor(name,nickname){
        this.name=name;
        this.nickname=nickname;

    }
    greet(){
        console.log(`Good night from ${this.name}`);
        
    }
    aim(){
        console.log("to marry Mrunal thakur");
    }
}

let obj1=new Actor("Dhanush","Mr.D");
obj1.greet();
obj1.aim();
