import React from 'react'
import "../App.css";

const Login =({isOpen, onClose, onSwitchToSignup })=> {

   if (!isOpen) return null; 
  return (
    <div className='modal-overlay'>
      
      <div className='modal-content'>

           <form >

                <button type='button' className="close-btn" onClick={onClose}>✖</button>

                  <h2>BookVista</h2>
                 
                  <input type="email"  placeholder='Email' />

                  <input type="password" placeholder='Password' />

                   <button type='submit'>Login</button>

                <p> Already have an account? <a href='/Signup'> Sign up</a> </p>

           </form>

      </div>

    </div>
  )
}

export default Login
