 let obj = {
    name:"rahul",
    age:25,
    favcolor: "white",
    ismale: true,
    location:"delhi",
    fn : function details(){
        console.log(`my name is ${this.name}and age is ${this.age}`)
    },
     info:{
    address:"new delhi",
    favmovie:"3 idiots"
 } 

 }


 console.log(obj);
 console.log(obj.name);
 console.log(obj["favcolor"]);
 
 //update my obj
 obj.name = "rahul parajapati";
 console.log(obj);
//  console.log(obj.details());
 console.log(obj.fn());

 console.log(obj.info.favmovie);
