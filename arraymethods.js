//map method

let num=[89,76,55,70];
let newarr=num.map((val)=>{
    return val*val;
});
console.log(newarr);




//  filter method

let arr=[1,2,3,4,5,6]
let newar=arr.filter((val)=>{
    // return val%2==0;
    return val>3;
})
console.log(newar)



//  reduce method

let arr1=[1,2,3,4];
const output=arr1.reduce((res,Curr)=>{
    return res+Curr;
});
console.log(output)



// PRACTICE QUESTIONS

let marks=[80,89,97,96,95,99]
let newmark=marks.filter((val)=>{
    return val>90
})
console.log(newmark)


// practice question2

let nums=prompt("enter the number")
let ar1=[];
for(let i=0;i<=nums;i++){
    arr[i-1]=i;
}
console.log(arr);


let sum=arr.reduce((prev,curr)=>{
    return prev+curr
})
console.log(sum)

let mul=arr.reduce((res,curr)=>{
    return res*curr

})
console.log(mul)