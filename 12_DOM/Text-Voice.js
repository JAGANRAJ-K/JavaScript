let myText=document.querySelector("textarea");
let myBtn=document.querySelector("button");
let mySelect=document.querySelector("select");

let allVoices=null;

speechSynthesis.addEventListener("voiceschanged",()=>{
    // console.log(speechSynthesis.getVoices());

     allVoices=speechSynthesis.getVoices();
     
     allVoices.forEach((e,i,arr)=>{
     let myOption=document.createElement("option");
         myOption.innerHTML=e.name;
        myOption.value=e.name
         mySelect.append(myOption);
     })
})


myBtn.addEventListener("click",()=>{


    // console.log(mySelect.value);
    
    let mySpeak=new SpeechSynthesisUtterance(myText.value);
    let onevoice=allVoices.find((e)=>{
        if(mySelect.value==e.name){
            return e;
        }
        
    })
    // console.log(onevoice);
    
    mySpeak.voice=onevoice;
    speechSynthesis.speak(mySpeak);
    // console.log(speechSynthesis.getVoices());
});

