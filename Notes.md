<!-- ! Global Scope -->
under global scope we having two 
        global object(var)
        script scope(let,const)

<!-- ! Hoisting -->

Moving the declaration top of the respective scope is known as hoisting.

Types of Hoisting:
1.variable hoisting
2.Function Hoisting

<!-- ! Variable hoisting -->

By Using var Keyword:-
                    Declaration goes to top of the scope and value initialised as undefined till actual initialization .That's why if we try to access before actual initialization we will get undefined.

If we have declared any variable by using var keyword and we trying to access that before it declaration,output will be undefined.
because that declaration part will be moving to the top
this is called as variable hoisting.

eg:

console.log(a); //undefined
var a=20;

By using let and const keyword:
                        Declartion goes to top of the scope and value will not be assigned till actual initialization. If we  try to access before actual initializaton we will get reference error due to TDZ.
Temporal Dead Zone-TDZ
        It is period of time between declaration to actual initialization. It will be created only for let and const variables.

Functional Hoisting:
    Entire function goes to top of the scope that why we can call the function before declaration still if work.

<!-- ! what is the difference between == and === -->

    ==                          ===
it checks only value        it checks value with datatype
console.log("20"==20);//true      console.log("20"===20);//false
     

<!-- ! Function -->

function:
    Function is set of instructions to perform particular task

function add(a,b)
{
    console.log("hello");
    return a+b;
}

let addResult=add(10,20);  //return value of the function //50
let addResult2=add // Represent the entire function and function will not be called


Types  of function:

1.Named Function:
    function having a name is called as named function
    Syntax:
        function abc(a,b)
        {
            return a*b
        }
2.Anonymous Function:
    function not having a name is called  as anonymous function
    Syntax:
        function ()
        {

        }
3.Function with expression:
    if we store a function inside a variable is called as function with expression
    let a= function(){}

4.IIFE:- Immediately Invoked function Expression
    Immediately invoked function expression ,function will be called immediately after the declaration.
    Syntax:
    () ()----------(function(){})()

5.Arrow Function :
It is the only function which can be created without using function keyword .it is used to reduce syntax.
Syntax: multiline                  Syntax2: single line           Syntax3:one parameter
 (a,b)=>{                                   (a,b)=> a+b                     a=>a*a
    return a+b
}

6.Nested Function
Function inside another function is called as nested function.
Syntax:
    function parent(){
        function child(){

        }
        child();
    }
    parent();

<!-- !Closure  -->
Closure is a scope.
It will created only in inner function for outer function variable not all variables which has been accessed in inner function.
Use case of closure:-
        Even though outer function completes the excution still inner function will remember outer function variables

<!-- ! Lexical Scope -->
Inner function can access outer function variables but outer function cannot access inner function variables this behaviour is called as lexical scope.

<!-- !Scope chain -->
It is process of javascript how it looks for a variable. It will search from inner most scope to global scope. this searching proceess is called as scope chain

7.Higher order function:
    if a function accept another function as an argument it is called higher order function.

8.CallBack function:
    function which is passing as an arguement is called as callback function.
    Syntax:
    function root(x,y,z) {
    return z(x,y);
    
}

function add(a,b) {
    return a+b;
    
}
root(50,1000,add);

9.Generator function:
    It is used to pause or resume function execution.To define generator function we need to use *(Asterick) after function keyword.Generator function return type generator object ,yield is the keyword used to pause the execution.
    next() method in gen obj used for resume the excution.

    the return type next() is object ,that will two properties done and value .

    done represents function entirely executed or not.

    Value provide what we given in yield keyword.

    Syntax:
    Function* abc(){
        console.log("hiii");
        yield 100;
        console.log("Hello");
        yield 500;
        console.log("bye");
    }

    let gen=abc();

    console.log(gen.next());
    console.log(gen.next());
    console.log(gen.next());

    10.function constructor
    11.Asynchrous function


    How javascript works?

    Source code-----------parsing------------------------ AST(Abstract Syntax tree)
                        Tokenisation--Convert to token      Code restructured for execution
                        check syntax error

    Interpreter----------------------------------------------Execution
    Hoisting                read line by line
    For data memory         Converts to machine instruction
    Allocated

    JIT Compiler---Frequently used code will convert to machine code and go for excuetion this is called  as Optimization

    <!-- ! This KeyWord -->

    this is a keyword used to represent current object.
    Global Scope------ window object
    function------ window object
    Methods -------Current object


    <!-- ! Call,Apply,Blind -->

    All three methods used to invoke the function with provided this value.
    
    It is used to change the value for this keyword .

Call: First Argument this value ,remaining arguments provided individually and the function will be called immediately.

Syntax:
abc.call(first,22,"abc@gmail.com");

Apply:
First arguement this value ,remaining arguements provided in the form array and the function will be called immediately.

Syntax:
abc.apply(second,[25,"bcd@gmail.com"]);

Bind:
First argument this value ,remaining arguments provided invidually.function will not be called immediately.it will create a function.we have to call that function for execution

Syntax: 
let newAbc=abc.bind(first,22,"abc@gmail.com");
newAbc();

<!-- ! New Keyword -->
New:
It is a keyword ,it is used to create object from constructor function or class.

It will create empty object 

It will assign that empty object to this keyword 

It will return updated object after constructor function execution

10.Constructor Function;
    It will provide blueprint for creating object.to diffrentiate from normal function first letter should be captial.

    Syntax:
    function Abc(x,y){
        this.name=x;
        this.age=y;
    }

    let obj1=new Abc("Ms Dhoni",43);


<!-- ! Object -->
It is collection of properties . Each property represent by key & value pairs.
It is used to store multiple values . And it can take any datatype as value.

We can create object in 4 ways:
1.Literal way
2.Function constructor
3.Class Constructor
4.Object constructor

<!-- Literal way -->
        let obj={name:"",
        age:""};
<!-- Function constructor -->
    function Player(name,age){
        this.name=name;
        this.age=age;
    }
    let obj=new Player("msd",43);

<!-- Class Constructor -->
class Player{
    constructor(name,age){
        this.name=name;
        this.age=age;
    }
}
let obj=new Player("msd",43);

<!-- Object constructor -->
let obj=new Object();

Property in Object 
Key + Value = property
we can provide key in 5 ways;
1.Identifier
2.String
3.Number
4.computed Way
5.Symbol

let obj={
    name:"Msd",--------identifier
    "age"=43,---------string
    1:"finisher",------number
    [a]:"thala"------Computed Way,
    Symbol():"Csk"--------Symbol
};

We can access properties in two ways
1.dot(.)-------it should be identifer
2.[]---------it should be string
Syntax:
obj.name----dot
obj["name"];----[]

Methods: if we store function inside object it is called as method.

Syntax:
let obj={
    greet:function(){}
        add(a,b){
            return a+b;
        }
}

<!-- ! primitive datatypes -->

Undefined :
    If declaration is done and initialization not done means it is undefined .type of undefined is undefined.
    
Null:
    Intentional absence is null.type of null is object.

BigInt:
    It is used to handle larger number with precision(accurately).
We can define Bigint in two ways:
1.Suffix with n -----------1230203932234423n
2.Bigint Function--------------Bigint(3242424356543444567)

Symbol:
    It is used to unique key in Object
    Syntax:
    let Obj={
        symbol():"msd"
    };


<!--! Boolean  -->
It has two values true and false,
We can define boolean values in two ways :
1.literal way------let a=true;
2.Boolean function-----let b=Boolean(5)//true


False values:
0,"",null,undefined,NaN,false
Truthy values:
Apart from this 6 all others are truthy values.

Number:
    Here decimal,Integer,Octal all are consider as numbers.
    We can define numbers in two ways:
    1.Literal way---10
    2.Number constructor---new Number(10);

String:
    Here single and multiple characters are consider as string.
We define string in 4 ways:
1.single quotes----''
2.double quotes----""
3.Back ticks(Template literals)---``
4.String Constuctor-----new String("anyvalue");

Template literals:
It is also known as backticks.It is used to define string.
1.we can provide multiline string by using ``
2.we can perform string interpolation

Accessing Variables or perform operation along with string is called as string Interpolation by using ${}


<!-- ! Methods -->

there are two types of methods 
1.static method
2.Non-Static method

Static methods:
    belongs to class or constructor function.

Non-Static methods:
    Belongs to instance(Object).

Object Static Methods:

Object.keys(ObjRef);----------It return array of keys
Object.values(ObjRef);----------It return array of values
Object.entries(ObjRef);----------It return key and values in 2d Array
Object.freeze(ObjRef);-----------It will freeze the object that means we cannot add,delete,upadate the properties
Object.seal(ObjRef);------------It will seal the object that means we cannot add,delete but we can update the properties
Object.assign(targetObj,obj1,obj2,obj3);-----Used to merge objects but all the changes will happen in targeted object
Object.isFrozen();-----------it will check whether the object is frozen or not and it will return boolean value.
Object.isSealed();-----------it will check whether the object is Sealed or not and it will return boolean value.

<!--? Note: -->
All freezed Objects are sealed but not all sealed objects are frozen.

Object non-static methods:
objref.hasOwnProperty(key):-It will check whether the property present or not and return boolean values 

<!-- ! String Methods  -->

Conversion:

toUpperCase()-------Convert to uppercase.
toLowerCase()------Convert to lowercase

trim:

trimStart()-------Initial empty space will be removed.
trimEnd()-------- at the end empty space will be removed.
trim()--------Both the side empty space will be removed.

Searching methods:

indexOf(char,starting index)-------return index of number of particular character second arguement is optional

lastIndexOf(char,startingIndex)---------return Index number but it will start from last index,second argument is opotional.

startsWith(str,startingIndex)----return boolean value if the string starts with provided string it will return true.

endsWith(str,startingIndex)---------return boolean.if it end with provided value it will return true.

includes(str,startingIndex)------- return boolean. if it exists with provided value it will return true.


Extracting methods:

charAt(index)-----returns single character .

slice(startingindex,endingindex)-------return part of the string .order of argument should be same ,we can provide negative index

substring(startingindex,endingindex)-----return part of the string .order of argument not important,but not accept negative index.

Other methods:
    concat(str1,str2)------------return merged string
    split(breakpoint)---------converts string to array
    replace(oldstr,newstr)---replace for first old str
    replaceAll(oldstr,newstr)---replace for all old str

<!-- ! Array -->
    It is an ordered collection of elements and each element represent by unique index number. in js array is hetrogenous.

we can create array in 3 ways:
1.literal way------let a=[];
2.Array Constructor------let b=new Array();
3.Array Static method from ------- let c=Array.from(iterable);


Array Methods:

Methods will modify original array.

.pop()------remove the element of an array and returns that element
.shift()-------remove the first element of an array and returns that element
.push(arg1,arg2,arg3...)-------add elements at the last index and return length of the array.
.unshift(arg1,arg2,arg3...)-------add elements at the first index and return length of the array.
.splice(index,delete count,arg1,arg2,arg3)-----used to remove ,add,replace particular element of an array.
.reverse()-----return reversed array
.sort()---- return sorted array.

Higher Order Methods or Iteration methods of array:

All the higher order methods will accept one arguement that is callback function.
Callback function accepts mostly three arguements element,index,array except reduce and reduce right methods.

.foreach()------return type is void. mostly used for iteration.
.map()---------return modified new array.
.filter()-------all the condition satisfied elements return in new array.
.find()----------returns first satisfied element.
.findIndex()----- returns index of first satisfied elements.
.some()------------returns Boolean value.if any one element satisfied condition also return true.
.every()-------returns Boolean value.if all elements satisfied condition then only return true.
.reduce()------returns accumulator value  in the first iteration accumulator is first element (e) is second element from second iteration accumulator is previous iterations return value
.reduceRight()-------same like reduce but iteration starts at last index and end by first index.

Conversion array to string:
.toString()-----will not accepts argument
.join()------it accepts arguements

Similar to string methods:
.indexOf()
.lastIndexOf()
.slice()
.includes()
.concat()

<!-- ! Timer Function -->
1.SetTimeout()-----Execute once after specific delay
2.SetInterval()-----Execute continously at specific interval

both will accept two arguement
i)Callback FUnction
ii)Timer

to stop setTimeout we need clearTimeout Function.
to Stop setInterval we need clearInterval Function.

<!-- ! DOM -->  Document Object Model
    It is a web API given by browser to modify html content in scripting language.
    In Js we can access through document object.
    In DOM all elements of html are represent as node

    We target html elements in 6 ways:
    1.document.getElementsByTagName()--------return type is html collection to access individual elements we need index number.
    2.document.getElementsByClassName()--------- return type is html collection to access individual elements we need index number.
    3.document.getElementsByName()-----------return type is node list to access individual elements we need index number.
    4.document.querySelectorAll()---------return type is node list.It is similiar to css selector ,we can access by index number.
    5.document.querySelector()----------return type is one particular element.no need of index number.
    6.document.getElementById()-------return type is one particular element.no need of index number.


Modifying Text:
Three ways we can modify text
1.innerHTML-----we can modify text space event tags inside the element .
2.textContext-----we can modify text and empty space.
3.innerText-----we can modify only text in that element.

modifying attributes:

we  can modifying any elements attribute by targeting the element and provide attribute as property.

eg:
src means element.src
id means element.id
type means element.type
only for class we have to mention classname for modification


Events:

Events are intractions or action happened between user and browser.

we can add events to an element in three ways:
1.addEventListener-------it will accept three argument event type,event handler and capturing value
Syntax:
    myInput.addEventListener("click",()=>{},true)

2.Event as Property:
we can directly event by using property
syntax:
myInput.onkeyup=()=>{}
myBtn.onclick=()=>{}

3.HTML attribute
    here we can provide events as an attribute to html elements.
Syntax:
js                                    html
<!-- function abc(){}                       <button onclick="abc()"> click </button> -->


Event Type:
1.KeyBoard events
2.Mouse events
3.Form events
4.Window events

<!-- KeyBoard Events -->

These are action or interaction done by user using  keyboard

i)keydown----while key is going down this event will be triggered
ii)keyup----while releasing the key this event will be triggered

<!-- Mouse Events -->

These action or interaction done by user by using mouse

i)click----while left click it will be trigerred
ii)dblclick----while double click it will triggerred
iii)Mouseover----while mouse on the element it will be triggerred 
iv)Mouseout----while leaving form the element it will be triggerred 

<!-- Form Events -->

These are the action or interaction happens inside form 

i)submit-----while submitting the form it will be triggered
ii)reset-----while resetting the form it will be triggered
iii)input------while doing any changes in the input it will be triggered immediately.
iv)change ----changes in the input but once changes completed it will be triggered or when it blur it will be triggered .


<!-- Window Events -->
while changes in the window these events will be triggered 

i)load----when document is loaded it will be triggered
ii)beforeunloaded ----just before document is unloaded it will be triggered like closing the tab,window navigate to other page.
iii)resize----while resizing the screen the screen it will be triggered 
iv)scroll----while scrolling the screen it will be trigerred


<!-- ! Event Propagation -->
It represents how one event traverse through DOM tree.
It has three stages:
1.Capturing--------Window to targeted element is called as Capturing stage
2.Target-----Reached the targeted element is called as target stage
3.Bubbling----Target element to window is called as bubbling stage

All the events will get triggered in bubbling phase by default.
If you want to triggered in capturing phase we need to provide third argument as true in addEventListener

<!-- Create Elements  -->
In DOM we can create elements in two ways:
1.document.createElement()
2..innerHTML();

We can delete or remove elements in two ways:
1.elementobject.removeChild(); ------It is used for removing the child element.
2.elementobject.remove();-----It is used to remove current element.

Adding Elements:
    we can add elements in dom three ways:
    appendchild()-------it will take one argument .it will add elements at last child.
    append()----used to add multiple elements. it will add elements as child
    prepend()----used to add multiple elements. it will add elements as first child

<!-- !Promise -->
It is an object .It will represent eventual completion or failure of asynchronous operation.We can create promise by using promise constructor.This constructor will take one argument call back function.this callback function will take two parameter resolve and reject function.

It has 3 stages:
1.pending---------initial state neither resolve nor rejected.
2.fullfilled--------promise resolved means fullfilled.
3.rejected--------failure is rejected.

We can handle promise in two ways:
1.then,catch,finally----all three will accept one callback function
then---resolved or fullfilled stage
catch----rejected or failure stage
finally----it will be trigger either with resolve or with reject

<!-- !Browser storage: -->
It allow us to store user data inside browser
1.local storage ----data is permanent-------Even after closing the browser data will be there.
2.session storage-------data will be in that tab only.if we close tab or browser data will be gone.

Common methods:
.getItem(key)
.setItem(key,value)
.removeItem(key)
.clear()

<!-- ! Fetch -->
-It is used to handle HTTP methods.
-It generally used for send request to server and get response from server.
-It is a function it accepts two arguement:
1.URL
2.(optional)Object

optional Object will have three properties:
-method---GET,POST,PUT,DELETE,PATCH
-headers
-body

<!-- GET,POST,PUT,DELETE,PATCH ! -->
-Get is used for get the data from server
-Post is used for create the data in the server
-Put is for update the data in the server
-Patch is also for update the data in the server
-Delete is for delete the data from the server

<!-- Method: -->
here we have to define how we send the data.

<!-- Body -->
the actual data which should be sent should be in body.

<!-- Synchronous -->

It will block the next code execution is called as Synchronous.

<!-- Asynchronous -->
Non-Blocking execution is called as Asynchronous.


---JavaScript is Single threaded language.That means all the execution will happen in one call stack.
---Call Stack:
        Here Synchronous code will be readed and executed first line by line whenever it encounter any asynchronous operation like promise,dom events,fetch,timer function It will push asynchronous code to web API.

---Web Api:
        Till promise got resolved or rejected or timer got expired or DOM events got triggered there call back function will wait in web Api.Once it get triggered it will push the call back function to call back queue

CallBack Queue:

        In Call back queue we have two queue:
        1.Micro task Queue
        2.Macro task Queue

MicroTask Queue:
        In Micro task queue promise call back function will be there

MacroTask Queue:
        In Micro task queue DOM events,Timer function call back function will be there

Event loop:
    Event loop will keep on checking whether call stack is empty or not.
    Whenever it is empty it will assign call back function from micro task queue.When call stack is empty then it assign call back function from macro task queue.


                CallStack                                       Web API
                    |                                              |
    Synchronous->----log("hi");                               Set Timeout  ,Set Interval
                                                            DOM Events  ,Fetch
    Asynchronous->SetTimeout(()=>{},2000)
                \>myPromise.then(()=>{})
                                                            Callback Queue
                                                            1st Microtask Queue
                                                            promise callback()
    Synchronous->----log("Bye");                            2nd macrotask queue
                                                            Dom events callback()
                                                            Timer callback()


Destructure:
    It is used to extract elements from array and properties from object and assign them to seperate variable.

    Syntax:
    array destructure-
                    let ipl=["csk","mi","srh","kkr"];
                    let [first,second]=ipl;

    Object destructure-
                    let obj={
                        name:"vignesh",
                        mobile:123456789,
                        email:abc@gmail.com
                    }
                    let {name,mobile}=obj;

<!-- ?Note -->
    For array destructuring we can provide any name as variable name but order should be same.
    For Object destructuring Variable name and key should be same but order can be different.

<!--! REST & SPREAD OPERATOR  -->

Both are represent by 3 dots(...).while declaring if we use 3 dots that is rest operation while assigning if we use ... that is spread operator.

REST--- it is used to pack the elements or properties.It is used for array destructuring,object destructuring and function it is used as parameter.

SPREAD-- it is used to unpack the elements or properties .It is used for copy the array,copy the object,merge array,merge object and in function it is used as argument.



Copy:
we can copy in 4 ways:
 value copy---all primitive values default it will do value copy.
 reference copy --- it will not copy the value it will copy the reference address.if we do changes in one object it will affect all the refered object.
 let obj2=obj;
 Shallow copy-----here first level properties will be copied the values but nested object will be refered.so if we do changes in first level property it will not affect other objects but if we do changes in nested object it will affect all the refered object

 We can achieve this in 2 ways:
 1.spread operator ---let obj2={...obj};
 2.Object.assign()----let obj3=Object.assign({},obj)

 Deep copy---it will create entirely new object with reference for nested object also.so if we do changes anywhere in one object it will never affect other object

 We can acheive this in 2 ways:
1.let obj3=JSON.parse(JSON.stringify(obj));
2.let obj4=structuredClone(obj);

What is javascript?
it is a high level programming language.it is used to created dynamic web pages

characteristics of js:
    1.Scripting language---it will not have compiler
    2.Interpreted language---it will read the code line by line
    3.loosely typed---it will not have strict syntax and there is no need to define data type
    4.dynamically type---data types will be determine at the run time
    5.single thread---all the execution will happen on call stack
    6.synchronous in nature but can perform asynchronous
    7.high level programing language--understandable by human
    8.object based language--- in js all are object