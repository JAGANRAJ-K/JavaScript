let btn=document.querySelector("button");

console.log("hiiiiii");

// for(let i=1;i<=10000;i++){
//     console.log("vanakkam");
// }

setTimeout(()=>{   //it is Asynchronous and after timer it will be in callback queue inside Macro task queue
console.log("hello");

},5000)

let promise=new Promise((res,rej)=>{
    res("vannakam");
    
});

promise.then((e)=>{   //handling promise is asynchronous it will be inside micro task queue (first micro task queue will execute) 
    console.log(e);
})
console.log("bye");
