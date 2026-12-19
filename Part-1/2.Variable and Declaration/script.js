// let a; //declare

// a = 10;//initilize

// let b = 20; //declare and intilize

// const discount = 5; //this valuse cannot be changes

// var c=11; //this is outdated  // added in th window
// //var , let will change the value

// {
//     var m=110;
// }
// console(print(m));


// var a=5;

// var a=15; //var can be reassign and redeclare


// let b=5;
// b=50;// let can be reassign

// // let b=5; // it show error let cannot redeclare

// const c=100;//const cannot be reassign and redeclare
// // c=110;//error
// // const c=1000;//error
// //TDZ-Temporal Dead Zone
// //TDZ=utna area jitne me js ko pata to hia ki varible exist karta hai par wo value nhi de sakta
// console.log(m) // it show the Cannot access 'm' before initialization instead of m not define

// let m=1; //tdz is only on let and const varible

// //+******************************** Hoist Impact Pr Type
// // hoisting - Ek variable ko jab JS mein banate hain, to wo variable do `isv` mein toot jata hai, and uska `declare` part upar chala jata hai, and `initialization` part neeche reh jata hai. 

// var c=12;

// var c=undefined; //part 1

// c=12; //part 2 this is hoist

// // var - hoist->undefined
// // let-hoist->X
// // const-hoist->x