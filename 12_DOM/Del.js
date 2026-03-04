
let myDiv=document.querySelector("div");
let myHead=document.querySelector("h1");
let myPara=document.querySelector("p");
let myBtn=document.querySelector("button");

// myDiv.removeChild(myPara);
// myPara.remove();

myBtn.addEventListener("click",()=>{
    myPara.remove();
})