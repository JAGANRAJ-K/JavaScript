// let myDiv=document.querySelector("div");

// let myh1=document.createElement("h1");
// myh1.innerText="Hey there!!!"

// // console.log(myh1);

// let myAnchor=document.createElement("a");
// let myInput=document.createElement("input");
// let myPara=document.createElement("p");

// myAnchor.href="./"
// myAnchor.innerHTML="link"
// myInput.type="text"
// myInput.placeholder="Enter your name"
// myPara.innerHTML="im from paragraph"

// // console.log(myAnchor);
// // console.log(myInput);

// myDiv.appendChild(myh1);  //add at first accepts only one arguement
// // myDiv.appendChild(myInput);
// // myDiv.appendChild(myAnchor);
// // myDiv.appendChild(myAnchor,myInput);

// myDiv.append(myAnchor,myInput);   //add  at end
// myDiv.prepend(myPara);   //add at beginning

// myDiv.innerHTML += `<h1>this is h1 tag</h1>
// <input type='password' placeholder='enter your password'>`



let mySection=document.querySelector("section");
let myFooter=document.querySelector("footer");

let myh1=document.createElement("h1");
let myPara=document.createElement("p");
let myBtn=document.createElement("button");

myh1.innerHTML="this is from section"
myPara.innerText="this paragraph from section"
myBtn.type="submit"
myBtn.innerHTML="Submit"
mySection.append(myh1,myPara,myBtn);

myFooter.innerHTML=`<h1>this is from footer</h1>
<p>this paragraph from footer</p>
<button type='reset'>Reset</button>`;