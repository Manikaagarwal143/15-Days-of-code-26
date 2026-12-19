import { useCallback, useEffect, useState } from 'react'

import './App.css'

function App() {
  const [length , setlength] = useState(8)
  const [numberAllowed , setnumberAllowed] = useState(false)
const [charater , setcharAllowed] = useState(false)
const [password , setpassword] = useState("")


const passgen = useCallback(()=>{
  let pass = ""
  let str = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz"
 if(numberAllowed) str += "0123456789"
 if(charater) str+= "{}[]()!@#$%^&*"

 for(let i =0;i<length;i++){
  let char = Math.floor(Math.random()*str.length)
pass+= str.charAt(char);
 }
 setpassword(pass);

} , [length , numberAllowed , charater , setpassword])

useEffect(()=> {

  passgen()} , [length , passgen , numberAllowed , charater])

  return (
    <>
  
   <div className='w-full max-w-md rounded-lg px-4 my-8 text-white bg-black'> PASSWORD GENERATOR
<div  className = ' flex my-4 rounded-xl'style  = {{backgroundColor : "gray"}}> 
  <input type = "text"
  value = {password}
  className='w-full py-1 px-3'
  placeholder='password'/>
  <button className = 'bg-blue-700 rounded'>copy</button>

</div>

<div className = 'flex text-sm gap-x-2'>
  <div className = 'flex items-center gap-x-1'>
    <input type ="range"
    min = {6}
    max={100}
    value = {length}
    className='cursor-pointer'
    onChange={(e)=> {setlength(e.target.value)}}
    />
    <label>Length : {length}</label>
    </div> 
  <div className="option">
          <input
            type="checkbox"
            checked={charater}
            id="charInput"
            onChange={() => setcharAllowed((prev) => !prev)}
          />
          <label >Characters</label>
        </div>
        <div className="option">
          <input
            type="checkbox"
            checked={numberAllowed}
            id="numberInput"
            onChange={() => setnumberAllowed((prev) => !prev)}
          />
          <label>Numbers</label>
        </div>
    </div>
  </div>
    </>
  )
}

export default App

//e is the change event
//e.target is the <input type="range"> element
//e.target.value is "20"
// and we are setting the lenght to 20