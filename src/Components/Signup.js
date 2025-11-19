import React from 'react'
import "../App.css";

const Signup =({isOpen, onClose, onSwitchToLogin })=> {

   if (!isOpen) return null; 
  return (
    <div className='modal-overlay'>
      
      <div className='modal-content'>

           <form >

                <button className="close-btn" onClick={onClose}>✖</button>

                  <h2>BookVista</h2>
                  
                  <input type="text" placeholder='First Name' />

                  <input type="text" placeholder='Last Name' />

                  <input type="email"  placeholder='Email'/>

                  <input type="password" placeholder='Password'/>

                  <input type="password" placeholder='Confirm Password'/>

                   <button type='submit'>Sign up</button>

                <p className='loginbutton'> Already have an account? <a href='/Login'> Login</a> </p>

           </form>

      </div>

    </div>
  )
}

export default Signup




