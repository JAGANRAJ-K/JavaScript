let myselect=document.querySelector("select");

let storage=["tamil nadu","kerala","andrapradesh","maharashtra","karnataka","telungana","madhya pradesh","gujarat","punjab","haryana"];

storage.sort();

storage.forEach((e,i,arr)=>{
    let myOption=document.createElement("option");
    myOption.innerHTML=e;
    myOption.value=e;
    myselect.append(myOption);
});

myselect.addEventListener("input",()=>{
    console.log(myselect.value);
});