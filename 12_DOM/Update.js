// setTimeout(()=>{
//     console.log("hello from js");
    
// },5000)

// let count=0;
// let abc=setInterval(()=>{   //it repeats execution again and again 
//  count++;
//  console.log(count);

//  if (count==5) {
//     clearInterval(abc);
//  }
    
// },500);

// let header=document.querySelectorAll("h1")[0];

// console.log(header);
// console.log(header.innerText);
// console.log(header.textContent);
// console.log(header.innerHTML);

// let myDiv=document.querySelectorAll("div")[0];

// console.log(myDiv);
// console.log(myDiv.innerHTML); //All text elements with space
// console.log(myDiv.innerText);  //Only text
// console.log(myDiv.textContent);  //text and space

let myHead1=document.querySelectorAll("h1")[0];

myHead1.innerHTML="heyy";

let myHead2=document.querySelectorAll("h1")[1];

myHead2.innerText="there!!!";

let myTitle=document.querySelector("title");

console.log(myTitle);

// myTitle.innerHTML="DOM Update";

setInterval(()=>{
    if(myTitle.innerHTML=="Dhoni"){
        myTitle.innerHTML="Thala";
    }else{
        myTitle.innerHTML="Dhoni";
    }
},2000);


let myButton=document.querySelectorAll("button")[0];
setInterval(()=>{
    if(myButton.innerHTML=="reset"){
        myButton.innerHTML="Restart";
    }else{
        myButton.innerHTML="reset";
    }
},2000);