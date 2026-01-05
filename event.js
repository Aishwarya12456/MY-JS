// let btn1=document.querySelector("#btn1");
// btn1.onclick=()=>{
//     console.log("btn1 was clicked");
//     let a=25;
//     a++;
//     console.log(a);
// }

// let div=document.querySelector("div");
// div.onmouseover=()=>{
//     console.log("you are inside div");
// }


// btn1.onclick=(evt)=>{
//     console.log(evt);
//     console.log(evt.type);
//     console.log(evt.target);
//     console.log(evt.clientX,evt.clientY);
// }

// btn1.addEventListener("click",(evt)=>{
//     console.log("button was clicked -handler1")
    // console.log(evt);
    // console.log(evt.type);
// });

// btn1.addEventListener("click",(evt)=>{
//     console.log("button was clicked -handler2")
   
// });

// btn1.removeEventListener("click",(evt)=>{
//     console.log("button was clicked -handler3")
   
// });
// btn1.addEventListener("click",(evt)=>{
//     console.log("button was clicked -handler4")
   
// });
// btn1.addEventListener("click",(evt)=>{
//     console.log("button was clicked -handler3")
   
// });



// practice question


let modebtn=document.querySelector("#mode");
let cumode="light";
modebtn.addEventListener("click",()=>{
    if (cumode==="light"){
        cumode="dark";
        document.querySelector("body").style.backgroundColor="blue";

    }else{
        cumode="light";
        document.querySelector("body").style.backgroundColor="red";
    }
    console.log(cumode);

})