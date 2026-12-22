//********Control FLow */
//if , else , else if 
function getGrade(val){
    if(val>=75){
        console.log("A");
    }else if(val>=50){
        console.log("B");
    }else if(val>=25){
        console.log("C");
    }else{
        console.log("Fail");
    }
}
getGrade(42)
//switch case
function isVowels(word){
    switch(word){
        case "A":
            console.log("A is the Vowel");
            break;
        case "E":
            console.log("E is the Vowel");
            break;
        case "I":
            console.log("I is the Vowel");
            break;
        case "O":
            console.log("O is the Vowel");
            break;
        case "U":
            console.log("U is the Vowel");
            break;
        default:
            console.log(`${word} is the Not Vowel`);    
    }    
}
isVowels("I");//enter Capital letter only for correct result

//ealy return parttern

function getGrade1(val){
    if(val>=75) return  console.log("A");
    else if(val>=50) return console.log("B");
    else if(val>=25) return console.log("C");
    else return console.log("Fail");
}


getGrade1(255)//callind early return pattern 
















