let input = document.querySelector("input");
let myBtn=document.querySelector("button");
let myDiv=document.querySelector(".output");


myBtn.addEventListener("click",async()=>{
    
    myDiv.innerHTML="";
    
    let myKey="10242c888f9318098718adae49a27541";
    let res=await fetch(`https://api.openweathermap.org/data/2.5/weather?q=${input.value}&appid=${myKey}`);
    let data=await res.json();
    
    let MyH3=document.createElement("h3");
    let myClimate=document.createElement("h3");
    let myWind=document.createElement("h3");
    
    MyH3.innerHTML=`Temperature in ${data.name} is⛅${Math.round(data.main.temp-273.15)}°C`;
    myClimate.innerHTML=`Climate:☁️ ${data.weather[0].main}`;
    myWind.innerHTML=`Wind Speed:${data.wind.speed}`
    myDiv.append(MyH3,myClimate,myWind);
    // console.log(data);
    


})