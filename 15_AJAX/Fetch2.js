let myMain=document.querySelector("main");

// let myfetch=fetch("https://fakestoreapi.com/products");

// myfetch.then((res)=>{
//     console.log(res);
//     let data=res.json();
//     data.then((e)=>{
//         console.log(e);
//     })
// })


async function abc() {
    let res=await fetch("https://fakestoreapi.com/products");
    let data=await res.json();
    console.log(data);
    data.forEach((e)=>{
        console.log(e);
        let myH3=document.createElement("h3");
        let myImg=document.createElement("img");
        let myPrice=document.createElement("h2");
        let myRating=document.createElement("h4");
        let myBtn=document.createElement("button");



        myH3.innerHTML=e.title;
        myImg.src=e.image;
        myImg.width=200;
        myBtn.innerHTML="Add to Cart";
        myRating.innerHTML=`Rating:🌟${e.rating.rate}`;
        myPrice.innerHTML=`Price: $${e.price}`;


        let myDiv=document.createElement("div");
        


        myDiv.append(myImg,myH3,myBtn,myPrice,myRating);
        myMain.append(myDiv);
        // console.log(myH3);
        
    })
}

abc()