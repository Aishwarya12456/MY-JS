let h2=document.querySelector("h2");
console.dir(h2.innerText);
h2.innerText=h2.innerText+ "  apna college";

// practice 2


let divs=document.querySelectorAll(".box");
for(div of divs){
    console.log(div.innerText);
}
// console.log(divs);
divs[0].innerText="new unique value"