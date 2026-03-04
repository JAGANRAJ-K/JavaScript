let myObj={
    name:"Jagan",
    email:"abc@gmail.com",
    mobile:9087654321
};
let wc=["india","pakistan","west indies","Newzland","South Africa"];


console.log(wc.toString());
console.log(wc.join());

console.log(JSON.stringify(wc));   //converts to string format(JSON) without modifying structure

let jsonwc=JSON.stringify(wc);
console.log(typeof jsonwc);

let jsonobj=JSON.stringify(myObj);
console.log(typeof jsonobj);
console.log(jsonobj);

let strArr=`[1,2,3,4]`

console.log(typeof strArr);

console.log(JSON.parse(strArr));  //converts to javascript format
