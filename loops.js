// print 1 to 5
for (let count = 1 ; count <= 5 ; count++){
    console.log("apna college");
}


// print sum 1 to 5
let sum=0;
for(let i=1;i<=5;i++){
    sum=sum+i;

}
console.log("sum=",sum)


// let total=0;
// for(let i=1;i<=5;i++){
//     console.log(i);
//     total+=i;
// }

// console.log(total);


let total=0;
let n=7;
for(let i=1;i<=n;i++){
    console.log(i);
    total+=i;
}

console.log(total);


// while loop


let i=1;
while (i<=5){
    console.log("i=",i)
    i++;
}

// do loop
let j=15;
do{
    console.log("i=",j);
    j++;
}
while(j<=20)


// for-of loop

let str="say"
for(let i of str){
    console.log(i);
}

let stri="say"
let size=0;
for(let i of stri){
    console.log(i);
    size++
}
console.log("string size=",size);


let student={
    name:"xt",
    usn:"2jh21",
    cgpa:8.9,


};
for (let i in student){
    console.log(i);
}



// print all even number from 0 to 100


for(let i=1;i<=100;i++){
    if(i%2==0)
        console.log("num=",i);

}

// create game
// let gamenum=25;
// let usernum=prompt("guess the number:");
// while(usernum!=gamenum){
//     usernum=prompt("guess the wrongnumber:");

// }
// console.log("right number");

// string

let str1="welcome";
let str2="to apna college";

console.log("str1.length",str1.length)
console.log("str1[0]",str1[0])


// templates

let sentence=`This is a template literal`
console.log(sentence);
console.log(typeof sentence)

let obj={
    item:"pen",
    price:10,

};
let output=`the cost of ${obj.item} is ${obj.price}rupees`
console.log(output)
console.log("the cost of",obj.item,"is",obj.price);

let specialstring=`this is a template literal ${1+2+3}`;
console.log(specialstring);
console.log("apna\ncollege")
let word="letter \nand\nsentence"
console.log(word.length)


// string method

// cases

let letter="   apna college"
console.log(letter.toUpperCase())
console.log(letter.toLowerCase())
console.log(letter.trim())


// slice
let letter1="apna college"
console.log(letter1.slice(1,10))
console.log(letter1.slice(1))

// concat
let a="string1";
let b="string2"
let c=423
console.log(a.concat(b).concat(c))



// replace
let A="string1 string2";
console.log(A.replace("ing1",""))
console.log(A.replace("string1 string2","hello"))

// index
console.log(A.charAt(14))


// practice questions


let fullname=prompt("enter your fullname without spaces")

console.log("@".concat(fullname).concat(fullname.length));