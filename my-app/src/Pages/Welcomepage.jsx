
import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useLocation } from 'react-router-dom';
import '../Componants/Componant.css';
import '../Componants/Layout.css';
import Layout from '../Componants/Layout';

function Welcomepage( ) {


  const location = useLocation();
  const { email, password } = location.state || {}; 

    const [user, setUser] = useState({});
    const [loading, setLoading] = useState(true);


    useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await axios.get('http://localhost:5000/user', { params: { email, password }});
        setUser(response.data);
      } catch (error) {
        console.error("Failed to fetch user:", error);
      } finally {
        setLoading(false);
      }
    };

    if (email && password) {
      fetchUser();
    }
  }, [email, password]);

    
  return (
    
<Layout >
<div className='main-content'>
         {loading ? (
      <>
      
        <h1>Loading...</h1>
        <p>Please wait...</p>

       
      </>
    ) : (
      <>
        <h1>Welcome {user?.name}</h1>
        <p>Logged in as: {user?.email}</p>
      </>
    )}
    </div>
    </Layout>
    )}


export default Welcomepage 
