// class Parent{
   
//     hello(){
//         console.log("hello");
    
//     }
// }
// class Child extends Parent{

// }
// let obj=new Child();



class person{
     constructor(name){
        console.log("enter parent constructor");
        this.species="home sapiens"
        this.name=name;
    }
    eat(){
        console.log("eat");
    }
    
}



class engineer extends person {
    constructor(name){
        console.log("enter child constructor");
        super(name);//invoke parent class invoker
        // this.branch=branch;
        // console.log("exit child constructor");
    }
    work(){
        super.eat();
        console.log("solve problems,building something");
    }
}
let engobj=new engineer("chemical");


//practice question 1
// let data="secret information";

// class user{
//     constructor(name,email){
//         this.name=name;
//         this.email=email;
//     }
//     viewdata(){
//         console.log("data =",data)
//     }
// }
// let student1=new user("x","x@gmail.com");
// let student2=new user("y","y@gmail.com");
// let student3=new user("z","z@gmail.com");



// practice question 2

let data="secret information";

class user{
    constructor(name,email){
        this.name=name;
        this.email=email;
    }
    viewdata(){
        console.log("data =",data)
    }
}
class Admin extends user{
    constructor(name,email){
        super(name,email);
    }
    editdata(){

        data="some new value"
    }
}
let student1=new user("x","x@gmail.com");
let student2=new user("y","y@gmail.com");
let student3=new user("z","z@gmail.com");

let admin1=new Admin("admin","a@gmail.com");



