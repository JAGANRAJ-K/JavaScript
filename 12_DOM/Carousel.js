// let input=document.getElementsByTagName("input")[0];
// console.log(input.type);
// console.log(input.placeholder);
// console.log(input.id);
// console.log(input.name);
// console.log(input.className);


// let img=document.getElementsByTagName("img")[0];

// console.log(img.src);
// console.log(img.alt);

// input.type="password";
// input.placeholder="Enter the password";
// input.id="password";


let myImg=document.querySelectorAll("img")[0];

let head=document.querySelectorAll("h1")[0];

let storage=[
    {path:"./Src/1.jpg",
    name:"parrot"},
    {path:"./Src/2.jpg",
    name:"buterfly"},
    {path:"./Src/3.jpg",
    name:"bird"},
    {path:"./Src/4.jpg",
    name:"flower"},
    {path:"./Src/5.jpg",
    name:"panda"}
];


let index=0;
let interval=setInterval(()=>{
    // clearInterval(interval);
myImg.src=storage[index++].path;
head.innerHTML=storage[index-1].name;
if(index==storage.length){
    index=0;
}

},1000);