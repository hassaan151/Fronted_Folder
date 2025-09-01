  import React from 'react'
  
  function App() {
    const [color,setColor] =React.useState("olive")
    const [ name , setName ] = React.useState("Ali")
    const [range , setRange] = React.useState(5)
    
    return (
      
      
      <div style={{backgroundColor : color}}>
        <button onClick={()=> setColor("green")}>Green</button>
        <button onClick={()=> setColor("red")}>Red</button>
        <br></br>
        {/* input value pick */}
        <input type='text' placeholder='Enter your name' value={name} onChange={(e)=> setName(e.target.value)} ></input>
        <input type='range' value={range} onChange={(e)=> setRange(e.target.value)} min={0} max={100} ></input>
        <br></br>
        <h1>{name}</h1>
        <h2>{range}</h2>
      </div>
    )
  }
  
  export default App