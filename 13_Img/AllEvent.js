let myInput=document.querySelector("input");
let myPara=document.querySelector("p");
let myBtn=document.querySelector("button");

//Using Add Event listener
// myBtn.addEventListener("click",()=>{
//     console.log("im from event listener");
    
// })

//Using element property
// myBtn.onclick=()=>{
//     console.log("im from element property");
    
// }

//html Attribute
// function abc(){
//     console.log("Im from javascript");
    
// }
// console.log(myInput,myPara);


//keyboard events

myInput.addEventListener("keyup",()=>{  //keydown-when you click any button on keyboard it will execute, keypress-similar to keydown, keyup-after clicking the button it will execute
    console.log("heloo");
    
})

// MouseEvent


myBtn.addEventListener("click",()=>{
    console.log("its  click");
    
})

myBtn.addEventListener("dblclick",()=>{
    console.log("its double click");
    
})

myBtn.addEventListener("mouseover",()=>{
    console.log("by using mouse hover");
})


let myhead=document.querySelector("h1");

myhead.addEventListener("mouseover",()=>{
   
    myhead.style.fontSize="50px";
        

})