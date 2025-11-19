import { useState } from "react"
import React from 'react'

const Navbar = ({ openLogin, openSignup }) => {
    
  return (
    <div>
      
 <nav className="mynavbar">
          <ul>
             <a className="abouttag" href="/about"><li>About</li></a>
            <a className="hometag" href="/"><li>Home</li></a>
            <a className="logintag" onClick={openLogin}> <li>Login</li></a>
            <a className="signuptag" onClick={openSignup}><li>Sign up</li> </a>
           <a className="chatbottag" href="/chatbot"><li>Chatbot</li> </a>

          </ul>
        </nav>

  




    </div>
  )
}

export default Navbar
