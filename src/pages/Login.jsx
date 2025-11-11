import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

function Login() {
  const navigate = useNavigate();
  const [currentstate, setcurrentstate] = useState('Sign up');

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [address, setAddress] = useState('');

  const onSubmithandler = async (event) => {
    event.preventDefault();

    try {
      if (currentstate === 'Sign up') {
        // Create user object
        const user = { name, email, password, address };

        // POST to JSON Server
        const res = await fetch("http://localhost:5000/users", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(user)
        });
        const data = await res.json();

        localStorage.setItem('user', JSON.stringify(data)); // Save user locally
        alert("Signup successful!");
        navigate('/');
      } else {
        // Login: check user in db.json
        const res = await fetch(`http://localhost:5000/users?email=${email}&password=${password}`);
        const users = await res.json();

        if (users.length > 0) {
          const user = users[0];
          localStorage.setItem('user', JSON.stringify(user));
          alert("Login successful!");
          navigate('/');
        } else {
          alert("Invalid email or password");
        }
      }
    } catch (error) {
      console.error("Error:", error);
    }
  };

  return (
    <form 
      onSubmit={onSubmithandler} 
      className='flex flex-col items-center w-[90%] sm:max-w-96 m-auto mt-14 gap-4 text-gray-800'
    >
      <div className='inline-flex items-center gap-2 mb-2 mt-10'>
        <p className='prata-regular text-3xl'>{currentstate}</p>
        <hr className='border-none h-[1.5px] w-8 bg-gray-800'/>
      </div>

      {currentstate === 'Sign up' && (
        <>
          <input 
            type="text"  
            placeholder='Name' 
            className='w-full px-3 py-2 border border-gray-800'
            value={name} onChange={(e) => setName(e.target.value)}
            required
          />
          <input 
            type="text"  
            placeholder='Address' 
            className='w-full px-3 py-2 border border-gray-800'
            value={address} onChange={(e) => setAddress(e.target.value)}
            required
          />
        </>
      )}

      <input 
        type="email"  
        placeholder='Email' 
        className='w-full px-3 py-2 border border-gray-800'
        value={email} onChange={(e) => setEmail(e.target.value)}
        required
      />

      <input 
        type="password"  
        placeholder='Password' 
        className='w-full px-3 py-2 border border-gray-800'
        value={password} onChange={(e) => setPassword(e.target.value)}
        required
      />

      <div className='w-full flex justify-between text-sm mt-[-8px]'>

        {currentstate === 'Login'
          ? <p onClick={() => setcurrentstate('Sign up')} className='cursor-pointer'>Create account</p>
          : <p onClick={() => setcurrentstate('Login')} className='cursor-pointer ml-39'>Login here</p>
        }
      </div>

      <button 
        type="submit" 
        className='bg-black text-white font-light px-8 py-2 mt-4'
      >
        {currentstate === 'Login' ? 'Sign in' : 'Sign up'}
      </button>
    </form>
  );
}

export default Login;
