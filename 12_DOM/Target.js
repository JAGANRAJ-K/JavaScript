console.log(window);

let allH1=document.getElementsByTagName("h1");

let allAnchor=document.getElementsByTagName("a");

let allButton=document.getElementsByTagName("button");

console.log(allAnchor[0]);
console.log(allAnchor[1]);
console.log(allH1[0]);
console.log(allH1[1]);
console.log(allButton[0]);
console.log(allButton[1]);

let allClass=document.getElementsByClassName("anyname");
console.log(allClass);

let allClass2=document.getElementsByClassName("any");
console.log(allClass2);

let allName=document.getElementsByName("Gender");
console.log(allName[0]);
console.log(allName[1]);


// let allCss=document.querySelectorAll(`input[name="Gender"]`);
// let allCss=document.querySelectorAll("button");
// let allCss=document.querySelectorAll(".anyname");
let allCss=document.querySelectorAll("div h1");

console.log(allCss);


let oneBtn=document.getElementById("btn");
console.log(oneBtn);

let oneCss=document.querySelector("#btn");
console.log(oneCss);
