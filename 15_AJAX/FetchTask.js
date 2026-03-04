let myMain=document.querySelector("main");

async function abc() {
    let res=await fetch("https://api.escuelajs.co/api/v1/products");
    let data=await res.json();
    console.log(data);

    data.forEach((e)=>{
        let img=document.createElement("img");
        let name=document.createElement("h3");
        let price=document.createElement("h2");
        let btn=document.createElement("button");
        let div=document.createElement("div");
        let link=document.createElement("a");

        img.src=e.images[0];
        name.innerHTML=e.title;
        price.innerHTML=`Price: ₹${e.price}`;
        btn.innerText="Add to Cart";

        div.append(img,name,btn,price);
        
        myMain.append(div);

        
    })
    
}

abc();