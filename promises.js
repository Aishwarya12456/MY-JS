// Promise=new Promise((resolve,reject)=>{
//     console.log("i am promise")
//     resolve(123)
// })



// promisas functions

// const getPromise=()=>{
    // const asyncFunc=()=>{
    function getData(dataId,getNextData){


    return new Promise((resolve,reject)=>{
        setTimeout(()=>{
            console.log("some data",dataId);
            resolve("success");
            if(getNextData){
                getNextData();
            }
        },4000);
        
        
        // console.log("i am promise");
        // reject("some error occurred");
        // resolve(124);

    });
}


// let myPromise=getPromise();
// myPromise.then((res)=>{
//     console.log("promise fulfilled");
// });

// myPromise.catch((err)=>{
//     console.log("rejected",err);
// });

// console.log("fecth data1");
// let p1=asyncFunc();
// p1.then((res)=>{
//     console.log(res);

// });


//promise chain

// let p1=getData(1);
// p1.then((res)=>{
//     console.log(res);

// });


// getData(1).then((res)=>{
//     console.log(res);
//     getData(2).then(()=>{
//         console.log(res);
//     });
// });/


getData(1)
.then((res)=>{
    return getData(2);

})
.then((res)=>{
    return getData(2);
    
})
.then((res)=>{
    return getData(2);
    
})


// async -await

async function api(){
    return new Promise((resolve,reject)=>{
        
        setTimeout(()=>{
            console.log("weather data");
            resolve(200);

        },2000);
    });

}
async function getWeatherData(){
await api();
await api();
}