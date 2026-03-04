let player1Dice1Result=document.querySelector(".player1 > .dice1 > h1");
let player1Dice2Result=document.querySelector(".player1 > .dice2 > h1");
let player1Dice1=document.querySelector(".player1 > .dice1 > button");
let player1Dice2=document.querySelector(".player1 > .dice2 > button");

let player1Total=document.querySelector(".Total>h1");
let player1Dice1Value=null;
let player1Dice2Value=null;
let player1TotalValue=null;


console.log(player1Dice1Result,player1Dice1);

player1Dice1.addEventListener("click",()=>{
    player1Dice1Value=Math.ceil(Math.random()*6);
    player1Dice1Result.innerHTML=player1Dice1Value;
    
    
    
    player1Dice2.disabled=false;
    player1Dice1.disabled=true;
});
player1Dice2.addEventListener("click",()=>{
    player1Dice2Value=Math.ceil(Math.random()*6);
    player1Dice2Result.innerHTML=player1Dice2Value;

    player1TotalValue=player1Dice1Value+player1Dice2Value;
    player1Total.innerHTML=`<h3>Total:${player1TotalValue}</h3>`
    
    player1Dice1.disabled=false;
    player1Dice2.disabled=true;
    
});
