// let myPromise=new Promise((res,rej)=>{   //resolve,reject,pending
// //    res("success");
//     rej("Failure");
// });

// console.log(myPromise);

// myPromise.then((any)=>{   //when promise object in resolve state then will executed
//     console.log("Iam from then");
//     console.log(any);
    
    
// }).catch((abc)=>{
//     console.log("Iam from catch");
//     console.log(abc);
    
    
// }).finally(()=>{
//     console.log("Iam from finally");

    
    
// })

let proposal=new Promise((res,rej)=>{

    console.log("will you marry me ?");

    let luck=Math.floor(Math.random()*2);
    console.log(luck);

    if (luck) {
        res("he will get chocolate");
    }else{
        rej("he will get tears");
    }
    
    
});

// proposal.then((a)=>{
// console.log(a);

// }).catch((b)=>{
// console.log(b);

// }).finally(()=>{
// console.log("Celebration");

// })

async function abc() {

    try{

     let res=await proposal
    console.log(res);

    }catch(e){
        console.log(e);
        
    }
    
}
abc();