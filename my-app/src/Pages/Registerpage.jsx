import React, { useState } from 'react';
 import { FaEye, FaEyeSlash } from 'react-icons/fa';
 import axios from 'axios';
import './Register.css';
 


function Registerpage() {
   const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [address, setAddress] = useState('');
  const [phone, setPhone] = useState('');
  
  const [password, setPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [showPassword, setShowPassword] = useState(false);
 const [showConfirmPassword, setShowConfirmPassword] = useState(false);
 const [error, setError] = useState('');


 const handleSubmit = async (e) => {
  e.preventDefault();

  if (password !== confirmPassword) {
    setError("Passwords do not match");
    return;
  }

  setError("");

  try {
    const response = await axios.post('http://localhost:5000/Registerpage', {
      name,
      email,
      password,
      address,
      phone,
    });

    alert("Registered successfully!");
    console.log(response.data);
  } catch (err) {
    console.error("Registration error:", err.response?.data || err.message);
    alert("Error occurred during registration");
  }
};




  return (
    <div className='wrapper'>

       <video autoPlay loop muted className="bg-video">
  <source src="/bg-video.mp4" type="video/mp4" />
  Your browser does not support the video tag.
</video>
      <form className='register-form' onSubmit={handleSubmit}>
        <h1>Register Page</h1>
        <label>Name:</label><br />
        <input type="text" placeholder='Enter your name' value={name}onChange={(e) => setName(e.target.value)}
          required
        />
        <br />
        <label>Email:</label><br />
        <input type="email" placeholder='Enter your email'   value={email} onChange={(e) => setEmail(e.target.value)} required/> 
        <br />
        <label>Password:</label><br />
        <div className="password-wrapper">
  <input
    type={showPassword ? 'text' : 'password'}
    placeholder='Enter your password'
    value={password}
    onChange={(e) => setPassword(e.target.value)} required
  />
  <span onClick={() => setShowPassword(!showPassword)}>
    {showPassword ? <FaEyeSlash /> : <FaEye />}
  </span>
</div>
        <br />
        <label>Confirm Password:</label><br />
        <div className="password-wrapper">
          <input
            type={showConfirmPassword ? 'text' : 'password'}
            placeholder='Confirm your password'
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)} required
          />
          <span onClick={() => setShowConfirmPassword(!showConfirmPassword)}>

            
            {showConfirmPassword ? <FaEyeSlash /> : <FaEye />}
          </span>
          {error && <p style={{ color: 'red' }}>{error}</p>}
        </div>
        <br />
        <label>Address:</label><br />
        <input type="Address" placeholder='Enter your address' value={address} onChange={(e) => setAddress(e.target.value)} required />
        <br />
        <label>Phone Number:</label><br />
        <input type="number" placeholder='Enter your phone number' value={phone} onChange={(e) => setPhone(e.target.value)} required/>
        <br /> 
        <button type="submit">Register</button>
      </form>
    </div>
  )
}

export default Registerpage
