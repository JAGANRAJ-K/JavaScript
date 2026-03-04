let myGet=document.querySelectorAll("button")[0];
let myPost=document.querySelectorAll("button")[1];
let OneData=document.querySelectorAll("button")[2];
let myPut=document.querySelectorAll("button")[3];
let myDelete=document.querySelectorAll("button")[4];
let mySection=document.querySelector("section");



myGet.addEventListener("click",async()=>{

    mySection.innerHTML="";
    let res=await fetch("https://69a68a18feb94223b31d61ef.mockapi.io/UserData");
    let data=await res.json();
    
    
    // console.log(data);
    data.forEach((e)=>{
        let name=document.createElement("h2");
        
        name.innerHTML=e.name;

        mySection.append(name);
    })
})

let obj={
    name:"jagan"
}

myPost.addEventListener("click",async()=>{
    mySection.innerHTML="";
    let res=await fetch("https://69a68a18feb94223b31d61ef.mockapi.io/UserData",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(obj)
    }); 
    
    let data=await res.json();
    console.log(data);
    
})

OneData.addEventListener("click",async()=>{
    mySection.innerHTML="";
    let res=await fetch("https://69a68a18feb94223b31d61ef.mockapi.io/UserData/15");
    let data=await res.json();

    let h2=document.createElement("h2");
    // console.log(data);
    h2.innerHTML=data.name;
    mySection.append(h2);
    
})

myPut.addEventListener("click",async()=>{
    let myobj={
        name:"dhoni"
    }
    mySection.innerHTML="";
    let res=await fetch("https://69a68a18feb94223b31d61ef.mockapi.io/UserData/15",{
        method:"PUT",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(myobj)
    });
    let data=await res.json();
    console.log(data);
    


})

myDelete.addEventListener("click",async()=>{
  let res=await fetch("https://69a68a18feb94223b31d61ef.mockapi.io/UserData/33",{
    method:"DELETE"
  });  

  let data=await res.json();
  console.log(data);
  
})