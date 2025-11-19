import React from 'react'
import Navbar from './Navbar'
const Chatbot = () => {
  return (
    <div className='chatbotblock' style={{margin: "0px", padding: "0px"}}>
      
             <header className="myheader">
                  
                     <Navbar/>
                  </header>


     <div className='chatbotheader'>

          <span>Chatbot Assistant</span>
 
             

     </div>



<div className='chatbotbody'>




</div>
<div className='botinputholder'>
<input className='botinputtext' type="text"  placeholder='Type a message or tell me how you feel...' /> 
  <i className="fa-solid fa-arrow-up sendIcon"></i>

</div>

    </div>
  )
}

export default Chatbot





