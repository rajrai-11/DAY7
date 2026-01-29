// let a=10;

// const delay= (t)=>{
//     return new Promise((resolve)=>{
//         setTimeout(resolve,t)
//     })
// }

// (async function(){
//     console.log("hello from backend");
//     await delay(5000)
//     console.log("hello after 5 secs")
// })();

// console.log("hello after iife");

// const counter= (function (){
//     let count=0;

//     return {
//         increment: function(){
//             count++;
//             return count;
//         },
//         getCount: function(){
//             return count;
//         }
//     }
// })();

// console.log(counter.getCount());
// counter.increment();
// console.log(counter.getCount())
// console.log(counter.count);


//hands-on with this keyword;
const obj1={
    fullName: "Raj",
    greet(){
        // console.log(this.fullName);
        setTimeout(()=>{
            console.log(this.fullName);
        },4000);
    }
}

// obj1.greet();
// console.log(this.name)
// function ageVerify() {
//     console.log(this.age)
// }

// const per1 = { age: 21 };
// const per2 = { age: 16 };
// ageVerify.call(per1);
// ageVerify.call(per2);

// ageVerify();

const obj={
    name:"raj"
}

const greet1 = function(name){
    console.log( name +" and "+ this.name)
}

// greet1.call(obj,"hello");

// const arr=[1,2,3,4,5]

// const greet2= function(...name){
//     console.log(typeof name + " and " + this.name)
// }

// greet2.apply(obj,arr);

const arr1=[1,2];

let total= function(...args1){
    console.log(args1);
}

// total(5,6,...arr1)
// const obj2={
//     name:"raj",
//     greet:function(){
//         console.log(super(this))
//     }
// }

// obj2.greet()

const obj3={
    name:"Raj"
}
const obj4={
    name:"Rai",
    __proto__:obj3,
}

console.log(obj3.__proto__);
