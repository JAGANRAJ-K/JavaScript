let myInput=document.querySelector("input");
let myBtn=document.querySelector("button");
let myol=document.querySelector("ol");


myBtn.addEventListener("click",()=>{
    // console.log(myInput.value);

    // myol.innerHTML+=`<li>${myInput.value}</li>`;
    
    let myli=document.createElement("li");
    myli.innerText=myInput.value;
    myol.append(myli);

    let mydelBtn=document.createElement("button");
    mydelBtn.innerHTML="Deleted"
    myli.append(mydelBtn);
    mydelBtn.addEventListener("dblclick",()=>{

        // myli.remove();
        myli.style.textDecoration="line-through"
    })
    myInput.value=""
})