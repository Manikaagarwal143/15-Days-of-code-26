let user = {
name:  "manika", 
age : 19 , 
place : "gwl",


// function in an object 
getUserDetails : function(){
    console.log(this); // this keyword
}

}

//console.log(user.name)
//console.log(user.getUserDetails())
//console.log(this)

function user1(name , age , place ){
this.name = name; 
this.age = age ;
this.place = place

return this
}
// this is an object 
const user_one = new  user1("hello" , 19 , "gwl")
console.log(user_one)
const user_two = new user1("hi" , 20 , "gwl")
console.log(user_one) // without the new keyword the vallues are overwrited
// hence we use new so that another object is created 

console.log(user_two)
// new 
// empty object is created using new 
// constructor is called 
// with the help of this all the values are assigned 