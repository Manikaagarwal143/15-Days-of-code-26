let myHeros = ["thor" , "spiderman"]
let heroPower = {

   thor : "hammer" , 
   spiderman : "sling",

   getSpiderPower : function(){
    console.log(`spiderman power is : ${this.spiderman}`)
   }


}

Object.prototype.manika = function(){   // declaring directly objects so that each array function everything get the property
console.log("manika is present in all objects")
}

heroPower.manika() // object(heropower) is accessing the property 
myHeros.manika()   // here array (myHeros) is assessing the property and it is allowed because the property is defined in objects
// now  creating for array 
Array.prototype.manik = function(){
    console.log("manika is present in array")
}
myHeros.manik()    // it will give output
//heroPower.manik()  // it will give  error because heropower is an object


//  PROBLEMM  SOLVED
const user_name = "mohit        "
const another_username = "manika       "


String.prototype.truelength = function(){
    console.log(`${this}`)
console.log(`true length is ${this.trim().length}`)

    }
user_name.truelength()
another_username.truelength()
"hello".truelength();


