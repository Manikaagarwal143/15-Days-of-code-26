function setUserName (username){
    this.username = username
    console.log("function callled")
}

function createuser(username , email , password){
//setUserName.call(username) // problem with this ??? the function is called buttt after the call of this function it goes out of executioon stack hence all the values are vansihed 
// we use 

setUserName.call(this , username) // what is the benifit of using this ?? 
// here we have passed this as this belong to createuser hence we are passing the object of createuser function so setuser is vansihed but "this" contain its value
 this.email = email
this.password = password
} 

const chai = new createuser("manika" , "manika@96" , "manika123")
console.log (chai)

