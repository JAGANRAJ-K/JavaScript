// let emailInput=document.querySelectorAll("input")[0];
// let passInput=document.querySelectorAll("input")[1];


// emailInput.addEventListener("input",(event)=>{
//     console.log(event.target);
    
// });

// passInput.addEventListener("input",(event)=>{
//     console.log(event.target);
    
// });


// let allInput=document.querySelectorAll("input");

// allInput.forEach((ele,i,arr)=>{
//     ele.addEventListener("input",(event)=>{
//         console.log(event.target.value);
        
//     });
    
// });


// let myForm=document.querySelector("form");

// myForm.addEventListener("submit",(event)=>{
//     event.preventDefault();
//     console.log(event);
    
// });


let section=document.querySelector("section");
let div=document.querySelector("div");
let btn=document.querySelector("button");


section.addEventListener("click",(event)=>{
    console.log("Im from section");
    event.stopPropagation();
    
});

div.addEventListener("click",(event)=>{
    console.log("Im from div");
    event.stopPropagation();
    
});

btn.addEventListener("click",(event)=>{
    event.stopPropagation();
    console.log("Im from button");
    
});