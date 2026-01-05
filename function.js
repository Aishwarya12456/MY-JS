// function myfunction(){
//     console.log("welcome to class")
//     console.log("Revature")
// };
// myfunction()

// function myfunction(msg){
//     console.log(msg)
// };
// myfunction("i love js")


// function 2 numbers sum

// function sum(a,b){
//     console.log(a+b)
// };
// sum(2,3)

//using return


// function sum(a,b){
//     s=a+b;
//     return s;

// };
// let val =sum(2,4);
// console.log(val);

// compact function arrow fuction

function sum(a,b){
    return a+b;
}
const arrowSum=(a, b)=>{
    console.log(a+b);

};
console.log(arrowSum)



function sum(a,b){
    return a*b;
}
const arrowMul=(a, b)=>{
    return a*b;

};



// practice questions

function countVowels(str){
    let count=0;
    for (const char of str){
        if(char==="a"||char==="e"||char==="i"||char==="o"||char==="u"){
            count++;;

        }
        }return count;

        // } console.log(count);
    }


    // practice question2
    
    const countVow=(str)=>{
        let count=0;
    for (const char of str){
        if(char==="a"||char==="e"||char==="i"||char==="o"||char==="u"){
            count++;;

        }
        }return count;

        // } console.log(count);
    }
        
    

    // for each function in arrays

    let arr=[1,2,3,4,5];
    arr.forEach(function printval(val){
        console.log(val);
    });

    let arr1=[9,8,7,5];
    arr1.forEach((val)=>{
        console.log(val);
});

   let arr2=["yellow","green","red","blue"];
    arr2.forEach((val)=>{
        console.log(val.toLocaleUpperCase());
});

