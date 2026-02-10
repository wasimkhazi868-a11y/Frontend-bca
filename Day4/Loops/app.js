//loops
//for Loops
// for(let i=0;i<10;i++){
//     console.log(i*i);
// }
//for -in
let obj = {
    name:"rahul",
    age:25,
    favcolor:"Black",
    location:"delhi"
}
for(let item in obj){
    //console.log(obj.item); error
    console.log(obj[item]);
}
