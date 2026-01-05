function hello(){
    // console.log("hello");
}
// setTimeout(hello,2000);
setTimeout(()=>{
     console.log("hello");

},4000);



// nesting
let age=19;
if(age>=18){
    if(age>=25){
    console.log("adult")

}else{
    console.log("child");
}
}else{
    console.log("senior")
}


for(let i=0;i<5;i++){
    let str=""
    for(let j=0;j<5;j++){
        str=str+j;

    }
    console.log(i,str);
}