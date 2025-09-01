import React from 'react'
import Home from './components/home'
import Contact from './components/contact'
import About from './components/about'
import Error from './components/error'
import { BrowserRouter as Router, Routes,Route, Link}  from 'react-router-dom'

function App() {
  return (
   
   <Router>
    <div>
       <h1>I,m Zaid</h1>
      <Link to="/">Home</Link> |{' '}
        <Link to="/about">About</Link> |{' '}
        <Link to="/contact">Contact</Link> |{' '}
      



















<Routes>
  <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="*" element={<Error />} />





</Routes>
    </div>
    </Router>
  )
}

export default App