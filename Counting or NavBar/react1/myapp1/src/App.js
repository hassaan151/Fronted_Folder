import React from 'react'
import './App.css';
import Navbar from'./comp/navbar'
import Hero from './comp/Hero';
import { useState } from 'react';

function App() {
  const[ num , setNum ] = useState(440);
  const[ name1 , setName ]= useState('Zaid');

  let name = "Ibrahim";
  let age = 20;

 function ahmad(){
  alert ("hlo Rahim ");
 }
 
 
  function add() {
    setNum(num+1)
  
  }

  function minus() {
    setNum(num-1)
  }

   function reset() {
    setNum(num*0)
  }

  function changeName() {
  setName("Ali")
 }


  return (
    <div>
    <h1>{num}</h1>
    <h2>{name1}</h2>
       <button onClick={reset}>Click For Reset</button>
     <button onClick={minus}>Click For - 1</button>
  <button onClick={add}>Click For + 1</button>
  <button onClick={changeName}>Yes Change</button>
    
      
      <Hero name="Zaid" age= {18} data="True"  ></Hero>
      <Hero name="Ali" age= {12} data="False"  ></Hero>
      <Hero name="Ibrahim" age= {19} data="True"></Hero>
      <Navbar/>
     
      <h1>Your name is {name}</h1>
      <h2>Your Age is {age}</h2>
      <button onClick={ahmad}>click here</button>


      <h1 className='App'>Hlo World</h1>

      <p className='App'>First</p>
        <p className='App'>2nd</p>
          <p className='App'>3rd</p>
            <p className='App'>4th</p>
              <p className='App'>5th</p>


              <ol>
                <li className='App'>class</li>
                <li className='App'>Name</li>
              </ol>
              <table>
                <tr>
                  <th>hlo</th>
                </tr>
                <tr>
                  <th>
                    worlds
                  </th>
                </tr>
              </table>
              <input type='text' placeholder='enter your name'></input> 
    </div>
  );
}

export default App;
 