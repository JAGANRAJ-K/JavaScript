// let arr=[1,2,3,4,5,6];
// let arr1=new Array(10,11,12,13);

// console.log(arr,arr1);

// // static method

// let arr2=Array.from("String");
// console.log(arr2);

//non-static methods

// Methods will modify original array

// let ipl=["CSK","KKR","MI","RR","GT","SRH","LSG","KXIP","DC","RCB"];

// console.log(ipl.pop()); // remove at the end
// console.log(ipl);
// ipl.push("kochi"); // add at the end
// console.log(ipl);

// console.log( ipl.shift()); //remove at the begining of the array

// ipl.unshift("CSK"); //add at the beggining of the array
// console.log(ipl);

// ipl.splice(1,1,"kkr");// we can remove the elements from the range of index where we want and after removing we can insert element in that place where we removed
// console.log(ipl);

// ipl.reverse();
// console.log(ipl);

// ipl.sort();
// console.log(ipl);

// let str="i am a string"
// str=str.split(" ");
// str.reverse();
// let str1=String(str);
// console.log(str1.replaceAll(","," "));

// let str="i am string";

// console.log(str.split("").reverse().join("")); //Reverse the string


// let ipl=["CSK","KKR","MI","RR","GT","SRH","LSG","KXIP","DC","RCB"];

//Iteratiion methods or Higher order methods


// ipl.forEach(function (ele,i,arr){
//     console.log(ele,i,arr);
    
// });

// console.log("foreach"); //default value of foreach is undefined or void it can't return value.

// let abc=ipl.forEach((ele,i,arr)=>{
//     console.log(ele,i,arr);
    
// });
// console.log(abc);


// console.log("map");

// let mapp=ipl.map((ele,i,arr)=>{
//     console.log(ele,i,arr);
//     return i;
// });

// console.log(mapp); // map will return value in array form we can modify return value

// console.log("filter");
    
// let fill= ipl.filter((ele,i,arr)=>{
//         console.log(ele,i,arr);

//         if(ele.includes("K")){
//             return ele;
//         }
        

//     });
// console.log(fill); // we can filter the data 

// console.log("find");
    
// let findd=ipl.find((ele,i,arr)=>{
//     console.log(ele,i,arr);
//      if(ele.includes("K")){
//             return ele;
//         }
        
    
// });

// console.log(findd); // it will return first satisfied value

// let findindex=ipl.findIndex((ele)=>{
//     return ele;
// })

// console.log(findindex);


// let num=[1,2,3,4,5,6];

// let someResult=num.some((ele)=>{ //if any single element satisfy the condition it return true
//     if (ele%2==0){
//         return ele;
//     }
// })

// console.log(someResult);

// let everyResult=num.every((ele)=>{  //if all the elements satisfies the condition then it return true
//     if (ele%2==0){
        
//         return ele;
//     }
// })

// console.log(everyResult);

// let num2=[3,4,2,5,7,9];
// let resultReduce=num2.reduce((a,e,i,arr)=>{  //first iteration a value is first element of array and then a value is return value of that function
//     console.log(e,a);
        
//     return e+a;   

    
// })

// console.log(resultReduce);
// 4 3 - e
// 2 7
// 5 9
// 7 14
// 9 21
// 30

// let resultReduceRight=num2.reduceRight((a,e,i,arr)=>{  //first iteration a value is last element of array and then a value is return value of that function
//     console.log(e,a);
//     return a+e;
// })

// console.log(resultReduceRight);
// 7 9
// 5 16
// 2 21
// 4 23
// 3 27
// 30

// let arr3=["biriryani","idli","dosai","pongal"];

// console.log(arr3.toString());
// console.log(arr3.join(" ")); //it accepts argument if we mention anything it will add in between   o/p:biriryani idli dosai pongal

// //Similar to string method

// console.log(arr3.indexOf("biriryani"));
// console.log(arr3.lastIndexOf("biriryani"));

// console.log(arr3.slice(0,3));
// console.log(arr3.includes("biriryani"));


let product=[
    {
        id:1,
        name:"pizza from pizzahut",
        price:"323",
        rating:4
        
    },
    {
        id:2,
        name:"fried chicken from KFC",
        price:"399",
        rating:4.2
        
    },
    {
        id:3,
        name:"Biriyani from dindukal thalapakatti",
        price:"299",
        rating:4.7
        
    },
    {
        id:4,
        name:"Burger from burgerkling",
        price:"150",
        rating:3.9
        
    },
    {
        id:5,
        name:"momos from wow momo",
        price:"320",
        rating:3.5

    },
    {
        id:6,
        name:"biriyani from biriyani boys",
        price:150,
        rating:3.7
    }


];

// console.log(product);


// product.forEach((ele,i,arr)=>{
//     console.log(ele.name);
// });

// product.map((ele,i,arr)=>{
//     console.log(ele.price);
    
// })

// let pricefilter=product.filter((ele,i,arr)=>{
//     if (ele.price>=100 && ele.price<=200){
//         return ele;
//     }
// });

// console.log(pricefilter);


// let ratefilter=product.filter((ele,i,arr)=>{
//     if(ele.rating>=3 && ele.rating<4){
//         return ele;
//     }
// });

// console.log(ratefilter);

// let pricee=product.filter(e => e.price>100 && e.price<200);

// console.log(pricee);

let search="BIRIYANI";

let productSearch=product.filter((ele,i,arr)=>{
    if(ele.name.toLowerCase().includes(search.toLowerCase())){
        return ele;
    }
});

console.log(productSearch[0].name);




