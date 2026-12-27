//**************** Functions */

// function fnc (){ //Function statement/declaration Method 1 
//     //code
// }

// let fnc = function(){//Function expression method 2 
//     //code
// }

// let fnc =()=>{//fat arrow function method 3 
//     //code
// }


//+++++++++++++++ Parameter and argument 


// function dance (v1 ){//The value v1 inside () is called a parameter. 
// console.log(`${v1} is Dancing`);
// }

// dance("Harsh");//Here, harsh is the argument. This is the original value we pass in the function. 


// function add (v1,v2){//Default value is `undefined`. 
//     console.log(v1,v2);//=undefine undefine
//     console.log(v1 + v2);//=undefine + undefine = NaN 
// }

// add();

// //++++++++++++++++++ Default , rest , Spread Parameters
// function add(v1=0, v2=0) {//if there is no argument pass then we can set to be default argument value. 
//     console.log(v1, v2);//if no argument passed then default value of both parameter will be 0
//     console.log(v1 + v2);//0 + 0 = 0
// }

// add();

//rest
//jab zyada argument rehta hai, toh  phir zyada parameter bhi banana padta hai, toh zyada parameter banane se bachne ke liye hum log `rest` use karte hain. (... )use for both rest and spread

// (...) this is rest parameter
//([...]) or ({...}) this is spread parameter

// function rest(...val){
// console.log(val); //It prints all the arguments passed by the function. 
// }

// rest(1,2,3,4,5,6,7,8,9);

// function rest2(a,b,c,...val){
// console.log(a,b,c,val); //It prints all the arguments passed by the function. 
// console.log(typeof a);//this is number
// console.log(typeof val);//rest, wrap the number into an object and print it to the console. 
// }

// rest2(1,2,3,4,5,6,7,8,9);

// //spread parameter use for array , obj
// function rest2(a,...val){
// console.log(a,val); //It prints all the arguments passed by the function. 
// console.log(typeof val);//spread, wrap the number into an object and print it to the console. 
// }

// rest2([1,2,3],[4,5,6],[7,8,9]);



//+++++++++++++++ retrun and early return function

// function a(){
//     return 15;//return function
// }

// console.log(a());


// function b(v1){
//     if(v1>=0) return "Positiv Number"//this is early return
//     return "Negative Number";
// }

// console.log(b(-1));


//++++++++++++++++ First Class Function 
//aise function ko value ki tarah treak kar sakte hai

// let a=function(){
//     console.log("Hiiiii");
// };

//a();//it call the function 

// function b(val){
//     val()//here i call the function
// }

// b(function(){//i can pass a funstion as arument
//     console.log("Kya hal hai");
// });


//+++++++++++++++ Higher Order Function(hof)
//hof aisa function hai jo ki function return karta hai ya phir function accept karta hai as a parameter

// //method 1
// function abcd(){
//     return function(){
//         console.log("Mai fun abcd k adhar hu");
//     }
// }
// //abcd() return the function so this is hof
// abcd()();// because ye ek function return kar raha hai esliye extra () to call the function

// //method 2
// function abcd1(fun){//it accept the function as a parameter
//     fun();//calling the function
// }

// abcd1(function(){
//     console.log("Mai argument wala function hu");
// });


// //+++++++++++++++ Pure VS Impure Function
// let a=12;
// //pure fnc
// //aisa fnc jo ki bahar k value ko na badle
// function f(){//this is pure function it dont chagne the a value
//     console.log("hiii");
// }
// f();
// console.log(a);//same value

// //aisa fnc jo bahar k value ko badal de
// function k(){//this change the value of a so this is impure function
//     a++;
//     console.log("Mai Impure hu yeee");
// }
// k();
// console.log(a);



//++++++++++++++++ Closure and lexical Scoping

// Closure ek aisa function hota hai jo ek aur function return karta hai, aur jo return karne wala function hai, wo parent function ka koi na koi variable use kar raha hoga. 

//closure fnc
function a(){
    let b=100;
    return function(){
        console.log(b);//it use parent fnc varibale 
    }
}

a()();



//lexical scoping

function abcd(){//here we can acess a , b ,c varible
    let a=10;//it scope is from line 167 to 173
    function bcde(){//here we can access b , c varible
        let b=20;//it scope is from line 169 to 172
        function cdef(){//here we can acess c varible this is lexical scoping
            let c=30;//it scope is from line 171 to 171
        }
    }
}