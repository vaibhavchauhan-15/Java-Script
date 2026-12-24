// //********Control FLow */
// //if , else , else if 
// function getGrade(val) {
//     if (val >= 75) {
//         console.log("A");
//     } else if (val >= 50) {
//         console.log("B");
//     } else if (val >= 25) {
//         console.log("C");
//     } else {
//         console.log("Fail");
//     }
// }
// getGrade(42)
// //switch case
// function isVowels(word) {
//     switch (word) {
//         case "A":
//             console.log("A is the Vowel");
//             break;
//         case "E":
//             console.log("E is the Vowel");
//             break;
//         case "I":
//             console.log("I is the Vowel");
//             break;
//         case "O":
//             console.log("O is the Vowel");
//             break;
//         case "U":
//             console.log("U is the Vowel");
//             break;
//         default:
//             console.log(`${word} is the Not Vowel`);
//     }
// }
// isVowels("I");//enter Capital letter only for correct result

// //ealy return parttern

// function getGrade1(val) {
//     if (val >= 75) return console.log("A");
//     else if (val >= 50) return console.log("B");
//     else if (val >= 25) return console.log("C");
//     else return console.log("Fail");
// }


// getGrade1(255)//callind early return pattern 




//rock paper scissor

// function rpc(user , comp){
//     if(user=="scissor" && comp=="paper") return "User";
//     if(user=="scissor" && comp=="rock") return "Computer";
//     if(user=="scissor" && comp=="scissor") return "Draw";
//     if(user=="rock" && comp=="scissor") return "User";
//     if(user=="rock" && comp=="paper") return "Computer";
//     if(user=="rock" && comp=="rock") return "Draw";
//     if(user=="paper" && comp=="scissor") return "Computer";
//     if(user=="paper" && comp=="rock") return "User";
//     if(user=="paper" && comp=="paper") return "Draw";
//     return "Invalid Input";
// }


function rpc(user , comp){
    if(user==comp) return "Draw";
    if(user=="scissor" && comp=="paper") return "User";
    if(user=="rock" && comp=="scissor") return "User";
    if(user=="paper" && comp=="rock") return "User";
    return "Computer";
}

console.log(rpc("scissor","paper"));//enter only correct value







