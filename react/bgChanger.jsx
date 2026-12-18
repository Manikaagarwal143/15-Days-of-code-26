import { useState } from 'react' 
import './App.css'

function App() {
  const [color, setColor] = useState("white")

  function change(color){
    setColor(color)

  }

  return (
    <div className='wi-full h-screen duration-200' style ={{backgroundColor : color}}>
      <div className=' fixed flex flex-wrap justify-center bottom-12 inset-x-0 px-2'>
        <div className='flex flex-wrap justify-center gap-3 bg-white px-3 py-2 rounded-3xl '>
          <button className='rounded outline-none px-4 py-4'  style = {{backgroundColor : "red" , color : "white"}} onClick= {() => change("red")}>Red</button>
           <button className='rounded outline-none px-4 py-4'  style = {{backgroundColor : "blue" , color : "white"}} onClick= {() => change("blue")}>blue</button>
            <button className='rounded outline-none px-4 py-4'  style = {{backgroundColor : "green" , color : "white"}} onClick= {() => change("green")} >green</button>
        </div>
      </div>






    </div>
  )
}
 // onclick requires a function hence we are using call backfunction matlab usko return me function hi
 //  chaiye ham diretly setcolor("red") agar likhte to fir ye ek value return kerta per onclik ko function 
 // chaiye return me 


export default App
