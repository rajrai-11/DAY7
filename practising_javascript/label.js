let value=['mon','tue','thur','wed','sun'];
let i=0;
// label_terminate_loop:while(i<10){
//     let a=0;
//     while(a<10){
//         if(value[a]==='wed'){
//             break label_terminate_loop;
//         }
//         else if(value[a]=='sun'){
//             break;
//         }
//         a++
//     }
//     i++;
//     console.log("got out of inner loop")
// }
// console.log('got out of outer loop')


//for in and for of loops

const obj={
    id:1,
    name:'raj',
    gender:'M',
    phone:810350000,
}
const arr=[9,8,7];

// for(let i in obj){
//     console.log(i,' : ',obj[i]);
// }

// for(let i of arr){
//     console.log(i)
// }


//for each protoype
// obj.forEach((value,key)=>{
//     // console.log(key,':',value);
// })


const obj2={
    0: 'abc',
    1: 'dfg',
    length: 3,
}

Array.prototype.forEach.call(obj2,(value,key)=>{
    console.log(value);
})


