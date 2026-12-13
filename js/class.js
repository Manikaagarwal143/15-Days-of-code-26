class user  {
    constructor(username, password , email){
        this.email=email
        this.password=password
        this.username = username
    }
    

    changePass(){
        return `${this.password}abc`
    }
    changeUsername(){
        return `${this.username.toUpperCase()}`
    }
}

const a =  new user("manika" , "@123", "manika@143" )
console.log(a.changePass())
console.log(a.changeUsername())
