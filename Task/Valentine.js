let noBtn=document.querySelector(".No");

console.log(noBtn);
let left=60;

noBtn.addEventListener("mouseover",()=>{
    
    left=left+5
    noBtn.style.left=`${left}%`


})
