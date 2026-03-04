let data=fetch();

data.then((e)=>{
console.log("im from then");
console.log(e);

}).catch((e)=>{
    console.log("im from catch");
    console.log(e);

}).finally(()=>{

})