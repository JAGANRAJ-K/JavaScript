// let myfetch=fetch();

// myfetch.then((e)=>{
//     console.log(e);
//     console.log("this from then");
    
// }).catch((e)=>{
//     console.log(e);
//     console.log("this from catch");
    
// })

// async function abc() {
//     try{
//         let myfetch=await fetch();

//     }catch(e)
//     {
//         console.log(e);
        
//     }
// }

// abc();

// let myfetch=fetch(" https://api.escuelajs.co/api/v1/products");
// console.log(myfetch);

// myfetch.then((res)=>{
//     console.log(res);
//     let data=res.json();
    
//     data.then((e)=>{
//         console.log(e);
        
//     }).catch((e)=>{

//     })

// }).catch((e)=>{
// // console.log(e);

// })

// async function abc() {
//     let res=await fetch("https://api.escuelajs.co/api/v1/products");

//     let data=await res.json();
//     console.log(res);
//     console.log(data);
    
// }

// abc()

// let fakeFetch=fetch("https://fakestoreapi.com/products");

// fakeFetch.then((res)=>{
//     console.log(res);
//     let data1=res.json();
//     data1.then((e)=>{
//         console.log(e);
        
//     })

// })

// async function abc() {
//     let res=await fetch("https://fakestoreapi.com/products");
//     console.log(res);

//     let data=await res.json();
//     console.log(data);
    
    
// }

// abc();

let myfetch=fetch("https://www.shoppersstack.com/shopping/products/alpha");

myfetch.then((res)=>{
    console.log(res);
    let data=res.json();


    data.then((e)=>{
        console.log(e);
        console.log(data);
        
    })

})