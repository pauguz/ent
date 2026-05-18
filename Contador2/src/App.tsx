import { useState } from 'react'

import './App.css'

function App() {
  const [count, setCount] = useState(0)
  

  const sum = ()=>{
    if(count<20){
      setCount(count+1);
    }
    
  }

  const res = ()=>{
    if(count>0){
    setCount(count-1)
  }
  }
  return (
    <>
      <h1>${count}</h1>
      <button onClick={()=>sum()}>
        +
      </button>
      <button onClick={()=>res()}>
        -
      </button>
      <button onClick={()=>setCount(0)}>
        R
      </button>
    </>
  )
}

export default App