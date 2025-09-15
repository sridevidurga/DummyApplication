import React, { useState } from 'react';
import { Routes, Route } from 'react-router-dom';
import reactLogo from './assets/react.svg'
import viteLogo from '/vite.svg'
import './App.css'


import Registerpage from './Pages/Registerpage';
import Welcomepage from './Pages/Welcomepage';
import Loginpage from './Pages/Loginpage';

import Homepage from './Pages/Homepage';
import Aboutpage from './Pages/Aboutpage';
import Contactpage from './Pages/Contactpage';
import './Pages/Login.css';
import './Pages/Register.css';
import { useLocation } from 'react-router-dom';

import './Componants/Componant.css';


import './Componants/Layout.css';

import Navbar from './Componants/Navbar';
import Sidebar from './Componants/Sidebar';
import Layout from './Componants/Layout';

function App() {
 const [userData, setUserData] = useState(null); 
// Show navbar only for these paths
  
  const ShowSidebarRoutes=['./welcome'];
  const showSidebar = ShowSidebarRoutes.includes(location.pathname);
  return (
    <>
      
       
      <Routes>
        <Route
           path="/" element={<Loginpage setUserData={setUserData} />} />
       
        <Route
          path="/register"
          element={<Registerpage />}
        />
        <Route
          path="/welcome"
          element={<Welcomepage user={userData} />}
        />


        <Route
          path="/Homepage"
          element={<Homepage />}
        />



        <Route
          path="/Aboutpage"
          element={<Aboutpage />}

        />
        <Route
          path="/Contactpage"
          element={<Contactpage />}
        />
      </Routes>
    
        
    
    </>
  )
}

export default App
