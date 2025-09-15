
import React, { useState } from 'react';
import Registerpage from './Registerpage';
import axios from 'axios';
const PORT = 5000;
import { useNavigate } from 'react-router-dom';
import './Login.css';


import { FaEye, FaEyeSlash } from 'react-icons/fa';
function Loginpage({ onRegisterClick }) {
    const [email, setEmail] = useState('');
    const [password, setPassword] = useState('');
    const [showPassword, setShowPassword] = useState(false);
    const [errors, setErrors] = useState({});

    const navigate = useNavigate();


    const handleSubmit = async (e) => {
    e.preventDefault();

    if (email.trim() === '') {
        alert('Email is required');
        return;
    }

    if (password.trim() === '') {
        alert('Password is required');
        return;
    }

        try {
      const response = await axios.post('http://localhost:5000/Loginpage', { email, password });
      
        alert(response.data.message); // Login successful
        console.log('User data:', response.data.user);

        
        navigate('/welcome', { state: { email, password } });

        // You can redirect or show profile page here

    } catch (err) {
        if (err.response) {
            const { status, data } = err.response;
            if (status === 404) {
                alert('User not found. Please register first.');
            } else if (status === 401) {
                alert('Invalid email or password.');
            } else {
                alert(data.message || 'Something went wrong.');
            }
        } else {
            alert('Server error. Please try again later.');
        }
        console.error('Login error:', err);
    }
};



    return (
        <div className='wrapper'>

            <video autoPlay loop muted className="bg-video">
  <source src="/bg-video.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>

            <div className="login-page"  >
                <h1>Login Page</h1>
                <form className='login-form'  onSubmit={handleSubmit}>
                    <label> Gmail  :</label><br />
                    <input type="email" placeholder='Enter your Gmail ' value={email} onChange={(e) => setEmail(e.target.value)} />
                    <br />
                    
                    <label>Password:</label><br />
                   <div className="password-wrapper">
                     <input
                       type={showPassword ? 'text' : 'password'}
                       placeholder='Enter your password'
                       value={password}
                       onChange={(e) => setPassword(e.target.value)}
                     />
                     <span onClick={() => setShowPassword(!showPassword)}>
                       {showPassword ? <FaEyeSlash /> : <FaEye />}
                     </span>
                   </div>
                    <br /><br />
                    <button type="submit">Login!</button><br /><br/>

                    <button type="button" onClick={() => navigate('/register')}>Register</button>
   
                </form>

            </div>
        </div>
    )
}

export default Loginpage
