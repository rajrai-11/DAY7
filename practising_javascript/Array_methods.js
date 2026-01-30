//sorting

// arr=[4,64,49,81];

// arr.sort((x,y)=>Math.sqrt(y)-Math.sqrt(x));

// console.log(arr);

const student=[
    {name:"Raj", age:22},
    {name:"dev", age:19},
    {name:"sahil", age:21},
    {name:"neha", age:20},
]

function com(x,y){
    return x.name.localeCompare(y.name);
}
const a=student.sort((x,y)=>com(y,x)-com(x,y))

// console.log(a);

//find method

const arr=[34,56,43,6,89];

let k=arr.find((x)=>x>50,arr);
console.log(k)

