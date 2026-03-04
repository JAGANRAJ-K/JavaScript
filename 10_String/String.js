let str="I'm from String";
let str1=new String("iam also string");
let str2="I AM UPPERCASE STRING";

// console.log(typeof str);

console.log(str.toUpperCase());
console.log(str1.toUpperCase());
console.log(str2.toLowerCase());
console.log(str2);


let str3="                   I'm String preffix with lot of space           "

console.log(str3.length);
console.log(str3.trimStart());//Used to remove the empty space at the beginning of the string
console.log(str3.trimStart().length);
console.log(str3.trimEnd().length);//Used to remove the empty space at the end of the string
console.log(str3.trim());//Used to remove the empty space of the string
console.log(str3.trim().length);
console.log(str3.length);

let str4="I'm String searching methods"

console.log(str4.indexOf("a"));
console.log(str4.lastIndexOf("a"));


console.log(str4.indexOf("o"));
console.log(str4.lastIndexOf("o"));

console.log(str4.indexOf("m"));2
console.log(str4.lastIndexOf("m"));//21


console.log(str4.indexOf("S"));//4
console.log(str4.indexOf("s",6)); //from 6th index it will search  11
console.log(str4.lastIndexOf("s"));//27

console.log(str4.indexOf("z")); // if the character is not in the string then it will return -1

console.log(str4.startsWith("I'm"));
console.log(str4.endsWith("ods"));
console.log(str4.includes("String")); //when we wanna check that the particular string is present in the some string  or not


let str5="Iam used to get part of the String";

console.log(str5.charAt(4));
console.log(str5.slice(4,8)); //get part of the string

console.log(str5.slice(16,20));
console.log(str5.substring(4,8));//get the substring from string
console.log(str5.slice(-30,-1));

console.log(str1.concat(str2).concat(str).concat(str5));

console.log(str5.split(" ")); //converts string to string array


let str6="I am a String";

console.log(str6.split(" "));

let str7="Im from chennai";

console.log(str7.replace('a','b'));
console.log(str7.replaceAll('n','z```'));


let str8="i am not a string";
str8=str8.toUpperCase();

 console.log(str8.split(" "));
 
