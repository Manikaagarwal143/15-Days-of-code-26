function multiplyBy5(num){
    return num*5;
}

multiplyBy5.power = 2 // what is this  --- ??? 
// function --- object --null
// java srript is a prototype language hence it goes for further searching
// function -- object--null
//     array -- object --  null
// string --- object  --null
// means if we define a funnction or an array or an string then
// then we can furtheer use more properties // here function is behaving like object
// similarly array and string can also behva like object 

// it is a prototype inhertence 


console.log(multiplyBy5(5))
console.log(multiplyBy5.power) //  output ==2
console.log(multiplyBy5.prototype) // output == {}
//  prototype of multiplyBy5 means all the inetrnal properties of
// multiplyBy5 eg we use this.num = num then num is a prototype

function createUser(username , score){
this.username = username 
this.score = score
}


//defining your own functinalities 
//how?? is this possible??
//a function can be further act as an object so it has its prototypes and prototypes contain properties 

//hence we can define like
createUser.prototype.increment= function(){
    this.score++;
}

createUser.prototype.printMe = function(){
    console.log(`username is ${this.username}`)
    console.log(`price is ${this.score}`)
}


const chai = new createUser("chai" , 25)  // we have used new keyword here // why because the property or functionality we have defined 
const tea =new  createUser("tea" , 250)   // is not known by chai variable hence to get recognized the property we have to use new

chai.increment();
chai.printMe();