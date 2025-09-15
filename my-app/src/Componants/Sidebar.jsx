import React from 'react'
import './Layout.css';
import './Componant.css';
import '../Pages/Homepage.jsx'
import '../Pages/Aboutpage.jsx';
import '../Pages/Contactpage.jsx';
function Sidebar() {
  return (
    <div className='Sidebar'>
      
        <ul>
           <li><a href="/Homepage">Home</a></li>
    <li><a href="/Aboutpage">About</a></li>
    <li><a href="/Contactpage">Contact</a></li>
</ul>
    </div>
  )
}

export default Sidebar
