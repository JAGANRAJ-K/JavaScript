class Player{
    constructor(name,age,sport){
        this.name=name;
        this.age=age;
        this.sport=sport;
    }
    info(){
        console.log(`
            Player name is ${this.name}
            Sports he is playing is${this.name}
            His Age is ${this.age}`);
        
    }
    static greet(){
        console.log(`Good afternoon`);
    }
}

let player1=new Player("dube",27,"Cricket");
let player2=new Player("Messi",35,"Football");

player1.info();
player2.info();

Player.greet();

let obj1={
    name:"Dube",
    age:27,
    role:"Six Hitter",
    sport:"cricket"
};

let obj2={
    name:"Messi",
    age:35,
    role:"left wing",
    sport:"Football"
};

console.log(Object.keys(obj1));
console.log(Object.values(obj1));

console.log(Object.keys(obj2));
console.log(Object.values(obj2));


console.log(Object.entries(obj1)); // it will return the whole property in seperate array format 

obj1.name="jadeja";
obj1.team="India";

delete obj1.role;

console.log(obj1);

obj2.name="Ronaldo";
obj2.team="Brazil";

delete obj2.role;

console.log(obj2);


let obj3={
    name:"MSD",
    age:43,
    role:"Wicket keeper"
};
Object.freeze(obj3); // when we don't want to upadate or delete or add anything to that object we use frezze method in Object

obj3.name="virat";
obj3.team="India";
delete obj3.team;
console.log(obj3);


let obj4={
    name:"Suresh Raina",
    age:37,
    role:"Batsman"
};
console.log(obj4);

Object.seal(obj4);// similiar to frezze  but it allows to update the value

obj4.name="Watson";
obj4.team="India";

delete obj4.team;
obj4.role="Opener";
console.log(obj4);

console.log(Object.isFrozen(obj2));//not freezed
console.log(Object.isFrozen(obj3));//freezed

console.log(Object.isSealed(obj3));//not sealed but freezed      All freezed are sealed but all sealed aren't freezed
console.log(Object.isSealed(obj4));//sealed


let obj5={
    name:"Virat"
};
let obj6={
    age:38
};

Object.assign(obj5,obj6);  // we are merging the obj6 to obj5
console.log(obj5);

console.log(obj1.hasOwnProperty("name")); // is the property is present or not


