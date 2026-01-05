// const student={
//     fullName:"shraddha",
//     marks:98.99,
//     printMarks:function(){
//         console.log("marks=",this.marks); //this means object that is student
//     },
// };


const employee={
    calTax(){
        console.log("tax rate is 10%");
    },
calctax2:function(){
    console.log("tax rate is 10%");
  }
};

const karan1={
    salary:5000,
    calTax(){
        console.log("tax rate is 20%");
    },
};

// employee details


// const karan2={
//     salary:50000,
// };
karan1.__proto__=employee;




// classes in js

class ToyotaCar{
    constructor(brand,mileage){
        console.log("creating new objects");
        this.brand=brand
        this.mileage=mileage;
    }
    start(){
        console.log("start");
    }
    stop(){
        console.log("stop");
    }
    setBrand(brand){
        this.brandName=brand;
    }
}

let fortuner=new ToyotaCar("fortune",10);
console.log(fortuner);
// fortuner.setBrand("fortuner,);
let lexus=new ToyotaCar();