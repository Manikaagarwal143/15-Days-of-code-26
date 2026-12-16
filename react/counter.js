// counter project 
import { useState } from 'react'
import heroImg from './assets/hero.png'
import reactLogo from './assets/react.svg'
import viteLogo from './assets/vite.svg'
import './App.css'

function App() {


let [counter , setCounter] = useState(15)  // usestate updates the counter every where presenet in code 
function addvalue(){                      // setcounter is a function which updates the counter value everywhere means the uasage of selecting every element by id is reduced 
  if(counter ==20){ 
   const a = document.getElementById('abc')
   a.innerHTML = "value cant be more  than 20"
  }

  if(counter < 20){
    counter =  counter +1
  setCounter(counter)
  }
}
 

function decValue(){

 if(counter ==0){ 
   const a = document.getElementById('abc')
   a.innerHTML = "value cant be less than 0"
//a.innerHTML = ""
  }


  if(counter >0){
  counter = counter -1;
  setCounter(counter)}
}



  return (
    <>
  <h1> COUNTER PROJECT </h1>
  <h3> CURRENT VALUE IS {counter}</h3>
  <button style = {{width : 'auto' }} onClick = {addvalue}>ADD VALUE</button>
  <button style={{width : 'auto'}} onClick = {decValue}>DECREASE VALUE </button>
  <div id = "abc"> </div>





    </>
  )
}

export default App
