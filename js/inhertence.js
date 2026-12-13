class user {
    constructor(username){
        this.username = username
    }
    login(){
        `${this.username} has logged in`
    }
}

class teacher extends user { // here extends means inherit the user class

constructor(username , email , password){
    super(username) //// here instead of using call and this we have directly used super here super tells that go to the user and fetch the username and store it
this.email = email
this.password = password}
addCourse(){
    console.log(`this course was added by ${this.username}`)
}
}
const chai = new teacher("manika" , "manika@123" , "123")
chai.addCourse()