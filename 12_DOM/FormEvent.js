let myForm=document.querySelector("form");
let myUser=document.querySelectorAll("input")[0];
let myPass=document.querySelectorAll("input")[1];
let myBtn=document.querySelector("button");


myForm.addEventListener("submit",()=>{
    console.log("I'm from form");
    console.log(myUser.value);
    console.log(myPass.value);
    
});

myForm.addEventListener("reset",()=>{
    console.log("im from reset");
    
});


// myUser.addEventListener("input",()=>{  //it will trigger if we provide any changes in input
//     console.log(myUser.value);
    
// });

// myUser.addEventListener("change",()=>{  // if we change the field then it will trigger
//     console.log(myUser.value);
    
// });

//Window Event

window.addEventListener("load",()=>{
    console.log("page loaded");
    
});


// window.addEventListener("unload",()=>{   // when switch to any other tab through link it will trigger
//     console.log("page unloaded");
    
// });


window.addEventListener("resize",()=>{

    console.log("Screen is resizing");
    console.log(window.innerHeight);
    console.log(window.innerWidth);
    
});

window.addEventListener("scroll",()=>{
    console.log("im from scrolling");
    
})

window.addEventListener("beforeunload",()=>{
    console.log("im from Unloading");
    
})
