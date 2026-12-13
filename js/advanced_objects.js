// we can not change the value of pi as it is a constant
const des = Object.getOwnPropertyDescriptor(Math , "PI")
console.log(des) /* because value: 3.141592653589793,
  writable: false,
  enumerable: false,
  configurable: false */


  // these properties cant be changed

//now doing same with our defined objects

const user = {
    name: " manika" , 
    age : "19" , 
    place : "gwalior"
}

const a = Object.getOwnPropertyDescriptor(user , "name")
console.log(a)

 /*value: ' manika',
  writable: true,
  enumerable: true,
  configurable: true */ 
  // changing the properties

  Object.defineProperty(user , "name" ,{
    writable : false , 
    enumerable : false
  })

  console.log(Object.getOwnPropertyDescriptor(user , "name"))

  // now lets check whether it is really enumerable or not means iterable ?

  /*for(let [key , value] of Object.entries(user)){
    console.log(`${key} : ${value}`)
  }*/

  // name is not shown in output

  ////////////self done///////////////////

    Object.prototype.manika = function(property){
        Object.defineProperty( this,property ,{
    writable : false , 
    enumerable : false
  })
    }
    
    user.manika("age")


  for(let [key , value] of Object.entries(user)){
    console.log(`${key} : ${value}`)
  }
