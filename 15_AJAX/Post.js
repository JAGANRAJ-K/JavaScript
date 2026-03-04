let myGet=document.querySelectorAll("button")[0];
let myPost=document.querySelectorAll("button")[1];
let mySection=document.querySelector("section");

let myObj={
    name:"jagan",
    email:"abc@gmail.com",
    password:12345,
    avatar:"https://api.dicebear.com/7.x/avataaars/svg?seed=testuser2"
};


myGet.addEventListener("click",async ()=>{
    mySection.innerHTML="";
    let myRes=await fetch("https://api.escuelajs.co/api/v1/users");
    let data=await myRes.json();
    // console.log(data);

    data.forEach((e,i,arr)=>{
        // console.log(e.name);
        let myImg=document.createElement("img");
        myImg.src=e.avatar;
        let myh1=document.createElement("h1");
        myh1.innerHTML=e.name;

        mySection.append(myImg,myh1);
    })
    
});

myPost.addEventListener("click",async ()=>{
    let myRes=await fetch("https://api.escuelajs.co/api/v1/users",{
        method:"POST",
        headers:{
            "Content-Type":"application/json"
        },
        body:JSON.stringify(myObj)
    });
    let data=await myRes.json();
    console.log(data);
    
});

